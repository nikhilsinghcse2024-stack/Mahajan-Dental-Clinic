import React from 'react';
import { APPROACH_PILLARS } from '../data/site';
import { Reveal, Section } from '../components/ui/Section';
import { ToothLineArt } from '../components/ui/Doodles';

export function ApproachSection() {
  return (
    <Section id="approach" tone="mist" ariaLabelledBy="approach-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1F6F78] mb-2">Our Approach</p>
          <h2
            id="approach-heading"
            className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
          >
            Calm, unhurried care built around patient trust.
          </h2>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[#5B6B73]">
          <ToothLineArt className="w-9 h-9 text-[#1F6F78]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {APPROACH_PILLARS.map((pillar, idx) => (
          <Reveal key={pillar.id} delay={idx * 0.05}>
            <article className="h-full rounded-2xl bg-[#F8FAFA] border border-[#0C2233]/10 p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <span className="text-sm font-medium text-[#BFA06A] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-2 font-display text-xl text-[#0C2233] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#5B6B73] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#0C2233]/8 text-xs text-[#5B6B73]">
                {pillar.reviewBasis}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
