import React from 'react';
import { CLINIC_INFO } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { ToothLogo } from './ToothLogo';

export function Footer() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like to connect with ${CLINIC_INFO.fullName}.`
  )}`;

  return (
    <footer className="bg-[#0C2233] text-[#E6F0EF] pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E6F0EF] border border-[#C6A667]/70 shrink-0">
                <ToothLogo className="w-6 h-6" />
              </span>
              <p className="font-display text-2xl text-white leading-snug">
                {CLINIC_INFO.fullName}
              </p>
            </div>
            <p className="text-sm text-[#E6F0EF]/80 leading-relaxed max-w-sm">
              {CLINIC_INFO.address.full}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={CLINIC_INFO.phone.telHref}
                onClick={() => trackEvent('cta_call_click', { location: 'footer' })}
                className="text-white hover:text-[#BFA06A] transition-colors tabular-nums"
              >
                {CLINIC_INFO.phone.display}
              </a>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp_click', { location: 'footer' })}
                className="text-[#E6F0EF] hover:text-white underline underline-offset-4"
              >
                WhatsApp Clinic
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h2 className="font-sans text-sm font-semibold text-white">Quick Links</h2>
            <ul className="space-y-2 text-sm text-[#E6F0EF]/80">
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Treatments
                </a>
              </li>
              <li>
                <a href="#facial-esthetics" className="hover:text-white transition-colors">
                  Facial Esthetics
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-white transition-colors">
                  Meet the Doctors
                </a>
              </li>
              <li>
                <a href="#planner" className="hover:text-white transition-colors">
                  Smile &amp; Skin Planner
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Google Reviews
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-white transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h2 className="font-sans text-sm font-semibold text-white">Clinic Hours</h2>
            <p className="text-sm text-[#E6F0EF]/80 tabular-nums">
              Mon, Wed, Thu, Fri, Sat: 12:00 PM – 4:30 PM &amp; 6:00 PM – 9:00 PM
            </p>
            <p className="text-sm text-[#E6F0EF]/80 tabular-nums">
              Tuesday &amp; Sunday: 12:00 PM – 4:30 PM only
            </p>
          </div>
        </div>

        {/* Compliance & Medical Disclaimer */}
        <div className="pt-8 space-y-3 text-xs text-[#E6F0EF]/75 leading-relaxed">
          <p>{CLINIC_INFO.compliance.footerDisclaimer}</p>
          <p className="text-[#E6F0EF]/60">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
