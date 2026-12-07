import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CLINIC_INFO } from '../data/site';
import { BookingForm, BookingPreset } from './BookingForm';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preset?: BookingPreset;
}

export function BookingModal({ isOpen, onClose, preset }: BookingModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const closeBtn = dialogRef.current?.querySelector<HTMLElement>('button[aria-label="Close booking dialog"]');
    closeBtn?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#0C2233]/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-[#0C2233]/10 shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#0C2233]/10">
          <div>
            <p className="text-xs font-medium text-[#1F6F78] mb-1">
              {CLINIC_INFO.shortName}
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl sm:text-3xl text-[#0C2233]"
            >
              Request an Appointment
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-11 h-11 rounded-xl border border-[#0C2233]/15 flex items-center justify-center text-[#0C2233] hover:bg-[#E6F0EF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <BookingForm preset={preset} formIdPrefix="modal-booking" />
      </div>
    </div>
  );
}
