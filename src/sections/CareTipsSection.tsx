import React from 'react';
import { CLINIC_IMAGES, PATIENT_CARE_TIPS } from '../data/site';
import { AccessibleImage } from '../components/ui/AccessibleImage';
import { Reveal, Section } from '../components/ui/Section';

export function CareTipsSection() {
  return (
    <Section id="care-tips" tone="porcelain" ariaLabelledBy="care-tips-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#1F6F78] mb-2">Patient Care Tips</p>
          <h2
            id="care-tips-heading"
            className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
          >
            Everyday habits that support healthy teeth and skin.
          </h2>
          <p className="mt-3 text-base text-[#5B6B73] max-w-xl">
            Simple, practical routines for daily care between clinic visits.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#0C2233]/10 aspect-[16/10] bg-[#E6F0EF]">
            <AccessibleImage
              src={CLINIC_IMAGES.oralCareFlatlay}
              alt="Bamboo toothbrush, ceramic cup, and eucalyptus leaf on porcelain travertine"
              className="w-full h-full object-cover"
              fallbackLabel="Daily Oral & Skin Care Essentials"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PATIENT_CARE_TIPS.map((tip, idx) => (
          <Reveal key={tip.id} delay={idx * 0.04}>
            <article className="h-full rounded-2xl bg-white border border-[#0C2233]/10 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl text-[#0C2233]">{tip.title}</h3>
                {tip.isPlaceholder && (
                  <span className="text-xs text-[#5B6B73]">Placeholder</span>
                )}
              </div>
              <p className="mt-2 text-sm text-[#5B6B73] leading-relaxed">{tip.summary}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
