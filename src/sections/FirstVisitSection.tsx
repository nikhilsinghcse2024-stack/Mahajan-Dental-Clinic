import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FIRST_VISIT_STEPS, WHAT_TO_BRING } from '../data/site';
import { Reveal, Section } from '../components/ui/Section';

export function FirstVisitSection() {
  return (
    <Section id="first-visit" tone="mist" ariaLabelledBy="first-visit-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-8">
          <p className="text-sm font-medium text-[#1F6F78] mb-2">Your First Visit</p>
          <h2
            id="first-visit-heading"
            className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
          >
            Four calm, straightforward steps from booking to follow-up.
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FIRST_VISIT_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-[#F8FAFA] border border-[#0C2233]/10 p-6">
                  <span className="text-sm font-medium text-[#BFA06A] tabular-nums">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-[#0C2233]">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#5B6B73] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-4">
          <aside className="rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-7">
            <h3 className="font-display text-2xl text-[#0C2233]">What to bring</h3>
            <p className="mt-2 text-sm text-[#5B6B73]">
              If you have these handy, bring them along—nothing is mandatory for a first
              conversation.
            </p>
            <ul className="mt-5 space-y-3.5">
              {WHAT_TO_BRING.map((entry) => (
                <li key={entry} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0C2233]">
                  <CheckCircle2
                    className="w-5 h-5 text-[#1F6F78] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
