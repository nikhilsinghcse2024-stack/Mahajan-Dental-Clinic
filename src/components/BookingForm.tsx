import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_TREATMENTS,
  FACIAL_ESTHETICS_CATEGORY,
} from '../data/site';
import { trackEvent } from '../lib/analytics';
import { getBookingSlotsForDate, getTodayIsoDateIst } from '../lib/hours';
import { Button } from './ui/Button';

export interface BookingPreset {
  service?: string;
  note?: string;
}

interface BookingFormProps {
  preset?: BookingPreset;
  formIdPrefix?: string;
  onSuccess?: () => void;
}

const SERVICE_OPTIONS = [
  ...DENTAL_TREATMENTS.map((t) => t.title),
  FACIAL_ESTHETICS_CATEGORY.title,
  'General Consultation / Not Sure',
];

const LAST_SUBMIT_STORAGE_KEY = 'mahajan_last_booking_ts';
const RATE_LIMIT_MS = 20_000;

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function BookingForm({
  preset,
  formIdPrefix = 'booking',
}: BookingFormProps) {
  const todayIso = useMemo(() => getTodayIsoDateIst(), []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preset?.service || SERVICE_OPTIONS[0]);
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState('');
  const [patientType, setPatientType] = useState<'New' | 'Existing'>('New');
  const [message, setMessage] = useState(preset?.note || '');
  const [honeypot, setHoneypot] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    whatsappUrl: string;
    date: string;
    timeSlot: string;
    service: string;
  } | null>(null);

  useEffect(() => {
    if (preset?.service) {
      const match = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === preset.service?.toLowerCase()
      );
      setService(match ?? preset.service);
    }
    if (preset?.note) {
      setMessage(preset.note);
    }
  }, [preset]);

  const slotInfo = useMemo(() => getBookingSlotsForDate(date), [date]);

  // Keep selected slot valid when user changes date to Tuesday or Sunday
  useEffect(() => {
    const current = slotInfo.slots.find((s) => s.label === timeSlot);
    if (!current || !current.enabled) {
      const firstEnabled = slotInfo.slots.find((s) => s.enabled);
      setTimeSlot(firstEnabled?.label ?? '');
    }
  }, [slotInfo, timeSlot]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Honeypot check
    if (honeypot.trim().length > 0) {
      return;
    }

    // Simple client rate limit
    try {
      const lastTs = Number(window.sessionStorage.getItem(LAST_SUBMIT_STORAGE_KEY) || '0');
      if (Date.now() - lastTs < RATE_LIMIT_MS) {
        setErrorMsg(
          'A request was just submitted. Please wait a few seconds or message us directly on WhatsApp.'
        );
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const normalizedPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!date || date < todayIso) {
      setErrorMsg('Please select today or a future date.');
      return;
    }

    if (!timeSlot) {
      setErrorMsg('Please choose an available time slot.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      name: trimmedName,
      phone: `+91 ${normalizedPhone}`,
      service,
      preferredDate: date,
      dayName: slotInfo.dayName,
      preferredTimeSlot: timeSlot,
      patientType,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Optional Google Apps Script Webhook POST
    if (CLINIC_INFO.integrations.bookingWebhookUrl) {
      try {
        await fetch(CLINIC_INFO.integrations.bookingWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Proceed smoothly to WhatsApp handoff even if webhook fails
      }
    }

    try {
      window.sessionStorage.setItem(LAST_SUBMIT_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore
    }

    const whatsappMessage = [
      `Hello, I would like to request an appointment at ${CLINIC_INFO.fullName}.`,
      `Name: ${trimmedName}`,
      `Phone: +91 ${normalizedPhone}`,
      `Patient: ${patientType}`,
      `Concern/Service: ${service}`,
      `Preferred Date: ${date} (${slotInfo.dayName})`,
      `Preferred Time: ${timeSlot}`,
      message.trim() ? `Notes: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${CLINIC_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    trackEvent('appointment_submit_success', {
      service,
      patientType,
      dayName: slotInfo.dayName,
    });

    setSubmittedSummary({
      whatsappUrl,
      date,
      timeSlot,
      service,
    });
    setIsSubmitting(false);

    // Open WhatsApp in new tab when triggered directly from submit
    try {
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    } catch {
      // Fallback button is visible in the confirmation state
    }
  };

  if (submittedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#E6F0EF]/70 border border-[#1F6F78]/25 p-6 sm:p-8 text-center space-y-4"
      >
        <div className="mx-auto w-12 h-12 rounded-full bg-[#1F6F78] text-white flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl text-[#0C2233]">
          We will confirm your appointment on WhatsApp
        </h3>
        <p className="text-sm sm:text-base text-[#5B6B73] max-w-md mx-auto">
          Request prepared for <span className="text-[#0C2233] font-medium">{submittedSummary.service}</span> on{' '}
          <span className="text-[#0C2233] font-medium tabular-nums">{submittedSummary.date}</span> ({submittedSummary.timeSlot}).
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            href={submittedSummary.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('cta_whatsapp_click', { location: 'booking_success' })}
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send on WhatsApp Now</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSubmittedSummary(null);
              setMessage('');
            }}
          >
            Submit another request
          </Button>
        </div>

        <p className="text-xs text-[#5B6B73] pt-2">
          {CLINIC_INFO.compliance.urgentCareNote}{' '}
          <a href={CLINIC_INFO.phone.telHref} className="text-[#1F6F78] font-medium underline">
            {CLINIC_INFO.phone.display}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formIdPrefix}-company`}>Company Website</label>
        <input
          id={`${formIdPrefix}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formIdPrefix}-name`}
            className="block text-sm font-medium text-[#0C2233] mb-1.5"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formIdPrefix}-name`}
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm sm:text-base text-[#0C2233] placeholder:text-[#5B6B73]/60"
          />
        </div>

        <div>
          <label
            htmlFor={`${formIdPrefix}-phone`}
            className="block text-sm font-medium text-[#0C2233] mb-1.5"
          >
            Mobile / WhatsApp (10 digits) <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formIdPrefix}-phone`}
            type="tel"
            inputMode="numeric"
            required
            placeholder="e.g. 98374 46288"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm sm:text-base text-[#0C2233] placeholder:text-[#5B6B73]/60 tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formIdPrefix}-service`}
            className="block text-sm font-medium text-[#0C2233] mb-1.5"
          >
            Service or Concern
          </label>
          <select
            id={`${formIdPrefix}-service`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm text-[#0C2233]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-medium text-[#0C2233] mb-1.5">
            Patient Type
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#E6F0EF]/70 border border-[#0C2233]/10">
            {(['New', 'Existing'] as const).map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={patientType === type}
                onClick={() => setPatientType(type)}
                className={`min-h-[38px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  patientType === type
                    ? 'bg-white text-[#0C2233] shadow-xs'
                    : 'text-[#5B6B73] hover:text-[#0C2233]'
                }`}
              >
                {type} Patient
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formIdPrefix}-date`}
            className="block text-sm font-medium text-[#0C2233] mb-1.5"
          >
            Preferred Date <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formIdPrefix}-date`}
            type="date"
            min={todayIso}
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm text-[#0C2233] tabular-nums"
          />
          <p className="mt-1 text-xs text-[#5B6B73]">
            Selected day: {slotInfo.dayName}
            {slotInfo.isEveningClosedDay ? ' (Afternoon hours only)' : ''}
          </p>
        </div>

        <div>
          <label
            htmlFor={`${formIdPrefix}-slot`}
            className="block text-sm font-medium text-[#0C2233] mb-1.5"
          >
            Preferred Time Slot <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${formIdPrefix}-slot`}
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm text-[#0C2233] tabular-nums"
          >
            {slotInfo.slots.map((slot) => (
              <option key={slot.id} value={slot.label} disabled={!slot.enabled}>
                {slot.label}
                {!slot.enabled ? ` (${slot.reason})` : ''}
              </option>
            ))}
          </select>
          {slotInfo.isEveningClosedDay && (
            <p className="mt-1 text-xs text-[#9C6F2E]">
              Evening clinic (6:00 PM – 9:00 PM) is closed on Tuesdays &amp; Sundays.
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formIdPrefix}-message`}
          className="block text-sm font-medium text-[#0C2233] mb-1.5"
        >
          Message or Notes (optional)
        </label>
        <textarea
          id={`${formIdPrefix}-message`}
          rows={3}
          placeholder="Briefly mention any discomfort, doctor preference, or questions…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2.5 text-sm sm:text-base text-[#0C2233] placeholder:text-[#5B6B73]/60"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="flex items-center gap-2 text-sm text-[#9B2C2C] bg-[#FFF5F5] border border-[#9B2C2C]/20 rounded-xl px-3.5 py-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </p>
      )}

      <div className="pt-1 space-y-3">
        <Button
          type="submit"
          size="lg"
          className="w-full px-4 sm:px-6 py-3 gap-2.5 text-sm sm:text-base text-center leading-snug"
          disabled={isSubmitting}
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="whitespace-normal">
            {isSubmitting ? 'Submitting…' : 'Request Appointment via WhatsApp'}
          </span>
        </Button>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6B73]">
          <span>For urgent pain, please call the clinic directly.</span>
          <a
            href={CLINIC_INFO.phone.telHref}
            onClick={() => trackEvent('cta_call_click', { location: 'booking_form' })}
            className="inline-flex items-center gap-1 font-medium text-[#1F6F78] hover:underline tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CLINIC_INFO.phone.display}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
