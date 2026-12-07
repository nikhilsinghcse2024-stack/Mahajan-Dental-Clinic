import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { DENTAL_TREATMENTS, TreatmentItem } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from '../components/ui/Button';
import { Reveal, Section } from '../components/ui/Section';

interface TreatmentsSectionProps {
  onBookTreatment: (treatmentTitle: string) => void;
}

export function TreatmentsSection({ onBookTreatment }: TreatmentsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    DENTAL_TREATMENTS[0]?.id ?? null
  );

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="treatments" tone="porcelain" ariaLabelledBy="treatments-heading">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-sm font-medium text-[#1F6F78] mb-2">
          Dental Care · Placeholder Scope (Confirm with Clinic)
        </p>
        <h2
          id="treatments-heading"
          className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
        >
          Clear explanations before every treatment decision.
        </h2>
        <p className="mt-3 text-base text-[#5B6B73]">
          General treatment categories are listed below for awareness. Exact procedures,
          sitting counts, and fees are confirmed by the doctor after clinical examination.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DENTAL_TREATMENTS.map((item: TreatmentItem, index: number) => {
          const isOpen = expandedId === item.id;
          const panelId = `expect-panel-${item.id}`;

          return (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="h-full rounded-2xl bg-white border border-[#0C2233]/10 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5B6B73]">
                    <span className="tabular-nums">0{index + 1}</span>
                    {item.isPlaceholderContent && (
                      <span>Confirm scope &amp; fee with clinic</span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl text-[#0C2233] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#5B6B73] leading-relaxed">
                    {item.shortDescription}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#0C2233] tabular-nums">
                    {item.feeNote}
                  </p>

                  {/* Expandable "What to expect" panel */}
                  <div className="mt-5 pt-4 border-t border-[#0C2233]/8">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleExpand(item.id)}
                      className="w-full flex items-center justify-between gap-2 py-2 text-left text-sm font-medium text-[#1F6F78] hover:text-[#185A62] cursor-pointer"
                    >
                      <span>What to expect</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div id={panelId} className="pt-2 pb-1 space-y-2">
                        <ul className="space-y-1.5 text-sm text-[#5B6B73]">
                          {item.whatToExpect.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1 h-1 rounded-full bg-[#BFA06A] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-[#5B6B73]/90 pt-1">
                          {item.typicalVisitNote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-2">
                  <Button
                    variant="secondary"
                    className="w-full justify-between"
                    onClick={() => {
                      trackEvent('treatment_book_click', { treatment: item.title });
                      onBookTreatment(item.title);
                    }}
                  >
                    <span>Book consultation for this</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
