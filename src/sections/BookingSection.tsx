import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { CLINIC_HOURS, CLINIC_INFO } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { BookingForm, BookingPreset } from '../components/BookingForm';
import { Section } from '../components/ui/Section';

interface BookingSectionProps {
  preset?: BookingPreset;
}

export function BookingSection({ preset }: BookingSectionProps) {
  return (
    <Section id="book" tone="porcelain" ariaLabelledBy="book-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-sm font-medium text-[#1F6F78] mb-2">
              Appointment Request
            </p>
            <h2
              id="book-heading"
              className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
            >
              Choose a convenient afternoon or evening slot.
            </h2>
            <p className="mt-3 text-base text-[#5B6B73]">
              Send your preferred date and time window below. Our reception team will
              confirm your exact slot via WhatsApp or phone.
            </p>
          </div>

          <div className="rounded-2xl bg-[#E6F0EF]/65 border border-[#0C2233]/10 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1F6F78] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm space-y-1">
                <p className="font-semibold text-[#0C2233]">Split-Shift Hours</p>
                <p className="text-[#5B6B73] tabular-nums">
                  Mon, Wed–Sat: {CLINIC_HOURS[0].shifts.map((s) => s.label).join(' & ')}
                </p>
                <p className="text-[#5B6B73] tabular-nums">
                  Tuesday &amp; Sunday: 12:00 PM – 4:30 PM only
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#0C2233]/10">
              <MapPin className="w-5 h-5 text-[#1F6F78] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#5B6B73]">{CLINIC_INFO.address.full}</p>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-[#0C2233]/10">
              <Phone className="w-5 h-5 text-[#1F6F78] shrink-0" aria-hidden="true" />
              <a
                href={CLINIC_INFO.phone.telHref}
                onClick={() => trackEvent('cta_call_click', { location: 'booking_section' })}
                className="text-sm font-medium text-[#0C2233] hover:text-[#1F6F78] tabular-nums"
              >
                {CLINIC_INFO.phone.display}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-8">
          <BookingForm preset={preset} formIdPrefix="section-booking" />
        </div>
      </div>
    </Section>
  );
}
