import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/site';
import { Section } from '../components/ui/Section';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <Section id="faq" tone="mist" ariaLabelledBy="faq-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-[#1F6F78] mb-2">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
          >
            Helpful answers before you visit.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B73]">
            Items marked as placeholder should be confirmed directly with the clinic
            reception desk.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#F8FAFA] border border-[#0C2233]/10 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-white/60 transition-colors cursor-pointer min-h-[56px]"
                >
                  <span className="font-medium text-base text-[#0C2233]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1F6F78] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#5B6B73] leading-relaxed border-t border-[#0C2233]/8"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
