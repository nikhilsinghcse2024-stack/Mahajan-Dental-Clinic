import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CLINIC_IMAGES,
  FACIAL_ESTHETICS_CATEGORY,
  FACIAL_ESTHETIC_PLACEHOLDER_TOPICS,
} from '../data/site';
import { trackEvent } from '../lib/analytics';
import { AccessibleImage } from '../components/ui/AccessibleImage';
import { Button } from '../components/ui/Button';
import { LeafLineArt } from '../components/ui/Doodles';
import { Reveal, Section } from '../components/ui/Section';

interface FacialEstheticsSectionProps {
  onBookSkinConsultation: () => void;
}

export function FacialEstheticsSection({
  onBookSkinConsultation,
}: FacialEstheticsSectionProps) {
  return (
    <Section
      id="facial-esthetics"
      tone="navy"
      ariaLabelledBy="esthetics-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <Reveal className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/15 bg-[#122D42] min-h-[280px] sm:min-h-[360px]">
            <AccessibleImage
              src={CLINIC_IMAGES.facialEstheticsSuite}
              alt="Serene facial esthetic care room with natural light and botanical accents"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              fallbackLabel="Facial Esthetics Suite · Confirm Services with Clinic"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-[#BFA06A] mb-3">
            <LeafLineArt className="w-7 h-7" />
            <span className="text-sm font-medium text-[#E6F0EF]">
              Facial Esthetics · Confirm Services with Clinic
            </span>
          </div>

          <h2
            id="esthetics-heading"
            className="font-display text-3xl sm:text-4xl text-white leading-tight tracking-[0.01em]"
          >
            Consultation-led facial esthetic care under one roof.
          </h2>

          <p className="mt-4 text-base text-[#E6F0EF]/85 leading-relaxed">
            {FACIAL_ESTHETICS_CATEGORY.shortDescription}
          </p>

          <p className="mt-2 text-sm text-[#BFA06A] tabular-nums">
            {FACIAL_ESTHETICS_CATEGORY.feeNote}
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {FACIAL_ESTHETIC_PLACEHOLDER_TOPICS.map((topic) => (
              <div
                key={topic.title}
                className="rounded-xl border border-white/15 bg-white/5 p-4"
              >
                <h3 className="font-sans text-sm sm:text-[15px] font-medium text-white">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs text-[#E6F0EF]/70">{topic.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              variant="light"
              size="lg"
              onClick={() => {
                trackEvent('cta_book_click', { location: 'facial_esthetics' });
                onBookSkinConsultation();
              }}
            >
              <span>Book a skin consultation</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <span className="text-xs text-[#E6F0EF]/75">
              Treatment choices are recommended only after in-person evaluation.
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
