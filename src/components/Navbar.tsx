import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/site';
import { useClinicStatus } from '../hooks/useClinicStatus';
import { trackEvent } from '../lib/analytics';
import { ToothLogo } from './ToothLogo';
import { Button } from './ui/Button';

interface NavbarProps {
  onOpenBooking: (preset?: { service?: string; note?: string }) => void;
}

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#facial-esthetics', label: 'Esthetics' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Location' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const { todayLabel } = useClinicStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    const firstFocus = drawerRef.current?.querySelector<HTMLElement>('button, a');
    firstFocus?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    if (window.location.hash !== '#home') {
      window.history.replaceState(null, '', '#home');
    }
  };

  return (
    <>
      {/* Sticky Glass Navbar — strict single-row layout */}
      <header className="sticky top-0 z-40 bg-[#F8FAFA]/90 backdrop-blur-md border-b border-[#0C2233]/10">
        <div className="mx-auto max-w-[1200px] px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: 44x44px ToothLogo Circular Glass Pill */}
          <motion.a
            href="#home"
            aria-label="Mahajan Dental & Facial Esthetic Center - home"
            onClick={handleLogoClick}
            onHoverStart={() => setLogoHovered(true)}
            onHoverEnd={() => setLogoHovered(false)}
            onTapStart={() => setLogoHovered(true)}
            onTap={() => setTimeout(() => setLogoHovered(false), 400)}
            onTapCancel={() => setLogoHovered(false)}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { y: -2 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E6F0EF]/90 backdrop-blur-sm border border-[#C6A667]/70 shadow-sm shrink-0"
          >
            <motion.span
              className="inline-flex items-center justify-center"
              animate={
                prefersReducedMotion
                  ? { rotate: 0 }
                  : logoHovered
                    ? { rotate: [0, -6, 6, 0] }
                    : { rotate: 0 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ToothLogo className="w-7 h-7" />
            </motion.span>
          </motion.a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5B6B73]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0C2233] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1F6F78]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA (+ Mobile drawer trigger below lg) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_book_click', { location: 'navbar' });
                onOpenBooking();
              }}
              className="inline-flex items-center justify-center rounded-xl font-medium bg-[#1F6F78] text-white hover:bg-[#185A62] active:bg-[#144C53] shadow-sm transition-all duration-200 cursor-pointer min-h-[44px] px-3 sm:px-4 py-2 text-[13px] sm:text-sm whitespace-nowrap shrink-0"
            >
              Book Appointment
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0C2233]/15 text-[#0C2233] hover:bg-[#E6F0EF] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Clinic navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#0C2233]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            ref={drawerRef}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[320px] bg-[#F8FAFA] shadow-2xl border-l border-[#0C2233]/10 p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#0C2233]/10">
                <span className="font-display text-lg text-[#0C2233]">Menu</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0C2233]/15 text-[#0C2233] hover:bg-[#E6F0EF] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-3 rounded-xl text-base font-medium text-[#0C2233] hover:bg-[#E6F0EF] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#planner"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[#0C2233] hover:bg-[#E6F0EF] transition-colors"
                >
                  Smile &amp; Skin Planner
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[#0C2233] hover:bg-[#E6F0EF] transition-colors"
                >
                  FAQs
                </a>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#0C2233]/10 space-y-3">
              <p className="text-xs text-[#5B6B73]">Today&apos;s hours: {todayLabel}</p>
              <Button
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackEvent('cta_book_click', { location: 'mobile_drawer' });
                  onOpenBooking();
                }}
              >
                Book Appointment
              </Button>
              <Button
                variant="outline"
                className="w-full"
                href={CLINIC_INFO.phone.telHref}
                onClick={() => trackEvent('cta_call_click', { location: 'mobile_drawer' })}
              >
                Call {CLINIC_INFO.phone.display}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
