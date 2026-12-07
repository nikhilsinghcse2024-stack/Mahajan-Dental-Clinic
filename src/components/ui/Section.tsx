import React from 'react';
import { motion } from 'motion/react';

type SectionTone = 'porcelain' | 'mist' | 'navy';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: React.ReactNode;
  ariaLabelledBy?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  porcelain: 'bg-[#F8FAFA] text-[#0C2233]',
  mist: 'bg-[#E6F0EF]/70 text-[#0C2233]',
  navy: 'bg-[#0C2233] text-[#F8FAFA]',
};

export function Section({
  id,
  tone = 'porcelain',
  className = '',
  children,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative py-16 sm:py-20 lg:py-24 scroll-mt-20 ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
