import React from 'react';
import { Calendar, Clock, MapPin, Phone, Star } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/site';
import { useClinicStatus } from '../hooks/useClinicStatus';
import { trackEvent } from '../lib/analytics';
import { AccessibleImage } from '../components/ui/AccessibleImage';
import { Button } from '../components/ui/Button';

interface HeroSectionProps {
  onOpenBooking: (preset?: { service?: string; note?: string }) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const { isOpenNow, headlineStatus, todayLabel } = useClinicStatus();

  const whatsappQuickUrl = `https://wa.me/${CLINIC_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like to enquire about an appointment at ${CLINIC_INFO.fullName}.`
  )}`;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#F8FAFA] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#0C2233]/8"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Primary Proposition & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Live Hours Status (clean unboxed status row — no pulsing dots) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm mb-5">
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  isOpenNow ? 'text-[#1F6F78]' : 'text-[#0C2233]'
                }`}
              >
                <Clock className="w-4 h-4 text-[#1F6F78] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{headlineStatus}</span>
              </span>
              <span aria-hidden="true" className="text-[#5B6B73]/50">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#5B6B73]">
                <MapPin className="w-4 h-4 text-[#1F6F78] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.address.shortSnippet}</span>
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.25rem,4vw,3.55rem)] leading-[1.12] tracking-tight text-[#0C2233]"
            >
              Gentle dental and facial care, explained clearly.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5B6B73] max-w-[54ch] leading-relaxed">
              Thoughtful consultations for routine dentistry, restorative care and facial
              esthetics at{' '}
              <span className="text-[#0C2233] font-medium">
                {CLINIC_INFO.fullName}
              </span>
              .
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                onClick={() => {
                  trackEvent('cta_book_click', { location: 'hero' });
                  onOpenBooking();
                }}
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                href={CLINIC_INFO.phone.telHref}
                onClick={() => trackEvent('cta_call_click', { location: 'hero' })}
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phone.display}</span>
              </Button>

              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp_click', { location: 'hero' })}
                className="text-sm font-medium text-[#1F6F78] hover:text-[#185A62] underline underline-offset-4 px-2 py-2 whitespace-nowrap"
              >
                Message on WhatsApp
              </a>
            </div>

            {/* Trust Strip — clean unboxed typography with separators */}
            <div className="mt-10 pt-6 border-t border-[#0C2233]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#0C2233]">
              <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                <Star
                  className="w-4 h-4 text-[#BFA06A] fill-[#BFA06A] shrink-0"
                  aria-hidden="true"
                />
                <span>{CLINIC_INFO.googleRating.label}</span>
              </span>
              <span aria-hidden="true" className="text-[#5B6B73]/50">
                ·
              </span>
              <span className="text-[#5B6B73]">Dental + Facial Esthetics</span>
            </div>
          </div>

          {/* Right Column: Serene Clinical Interior Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#E6F0EF] border border-[#0C2233]/10 min-h-[280px] sm:min-h-[360px] lg:min-h-[460px]">
              <AccessibleImage
                src={CLINIC_IMAGES.heroSuite}
                alt="Bright, calm dental consultation suite with warm daylight at Mahajan Dental & Facial Esthetic Center"
                priority
                className="w-full h-full object-cover lg:absolute lg:inset-0"
                fallbackLabel="Calm Consultation Suite · Sadar Bazar, Agra"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2233]/85 via-[#0C2233]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs text-[#E6F0EF]/90 tabular-nums">
                  Today&apos;s hours: {todayLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
