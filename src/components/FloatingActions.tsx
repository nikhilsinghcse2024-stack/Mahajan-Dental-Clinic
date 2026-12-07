import React from 'react';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/site';
import { trackEvent } from '../lib/analytics';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

export function FloatingActions({ onOpenBooking }: FloatingActionsProps) {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like to book an appointment at ${CLINIC_INFO.fullName}.`
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('cta_whatsapp_click', { location: 'floating_desktop' })}
        aria-label="Chat with the clinic on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 px-4 py-3 rounded-full bg-[#1F6F78] text-white shadow-lg hover:bg-[#185A62] transition-all duration-200 text-sm font-medium whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Compact Sticky Action Bar (keeps aggregate sticky chrome well under 15% viewport height) */}
      <div
        role="region"
        aria-label="Quick clinic contact actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F8FAFA]/95 backdrop-blur-md border-t border-[#0C2233]/12 px-2 py-1.5"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={CLINIC_INFO.phone.telHref}
            onClick={() => trackEvent('cta_call_click', { location: 'mobile_sticky_bar' })}
            className="min-h-[44px] rounded-xl flex items-center justify-center gap-1.5 text-sm font-medium text-[#0C2233] hover:bg-[#E6F0EF] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#1F6F78] shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_book_click', { location: 'mobile_sticky_bar' });
              onOpenBooking();
            }}
            className="min-h-[44px] rounded-xl bg-[#1F6F78] text-white flex items-center justify-center gap-1.5 text-sm font-medium hover:bg-[#185A62] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('cta_whatsapp_click', { location: 'mobile_sticky_bar' })}
            className="min-h-[44px] rounded-xl flex items-center justify-center gap-1.5 text-sm font-medium text-[#0C2233] hover:bg-[#E6F0EF] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#1F6F78] shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
