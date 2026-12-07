import React, { useState } from 'react';
import { AlertCircle, ArrowRight, Lock, Phone, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/site';
import { trackEvent } from '../lib/analytics';
import {
  generatePlannerPreview,
  PlannerAgeGroup,
  PlannerConcern,
  PlannerDuration,
  PlannerResult,
  PlannerVisitTime,
} from '../lib/planner';
import { Button } from '../components/ui/Button';
import { Reveal, Section } from '../components/ui/Section';

interface PlannerSectionProps {
  onBookFromPlanner: (preset: { service: string; note: string }) => void;
}

const CONCERNS: PlannerConcern[] = [
  'Tooth pain',
  'Cleaning and check-up',
  'Cosmetic smile',
  'Braces or alignment',
  'Missing tooth',
  'Skin concern',
];

const DURATIONS: PlannerDuration[] = [
  'Just started (1–2 days)',
  'A few weeks',
  'A few months or longer',
];

const AGE_GROUPS: PlannerAgeGroup[] = ['Child / Teen', 'Adult', 'Senior (60+)'];

const VISIT_TIMES: PlannerVisitTime[] = [
  'Afternoon (12:00 PM – 4:30 PM)',
  'Evening (6:00 PM – 9:00 PM, Mon/Wed–Sat)',
];

const CONCERN_TO_SERVICE: Record<PlannerConcern, string> = {
  'Tooth pain': 'Root Canal Treatment',
  'Cleaning and check-up': 'General Dentistry',
  'Cosmetic smile': 'Smile Design & Cosmetic Dentistry',
  'Braces or alignment': 'Braces & Aligners',
  'Missing tooth': 'Dental Implants & Crowns',
  'Skin concern': 'Facial Esthetics & Skin Care',
};

export function PlannerSection({ onBookFromPlanner }: PlannerSectionProps) {
  const [concern, setConcern] = useState<PlannerConcern | ''>('Cleaning and check-up');
  const [duration, setDuration] = useState<PlannerDuration>('A few weeks');
  const [ageGroup, setAgeGroup] = useState<PlannerAgeGroup>('Adult');
  const [preferredTime, setPreferredTime] = useState<PlannerVisitTime>(
    'Afternoon (12:00 PM – 4:30 PM)'
  );
  const [validationError, setValidationError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PlannerResult | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concern) {
      setValidationError('Please select a concern above to view consultation guidance.');
      return;
    }
    setValidationError('');
    setIsLoading(true);
    trackEvent('planner_generate', { concern, duration, ageGroup, preferredTime });

    const preview = await generatePlannerPreview({
      concern,
      duration,
      ageGroup,
      preferredTime,
    });

    setResult(preview);
    setIsLoading(false);
  };

  const handleBookFromResult = () => {
    if (!concern) return;
    trackEvent('planner_book_click', { concern });
    onBookFromPlanner({
      service: CONCERN_TO_SERVICE[concern],
      note: `Request: Consultation guidance (${concern} · ${duration} · ${ageGroup} · Preferred: ${preferredTime})`,
    });
  };

  return (
    <Section id="planner" tone="porcelain" ariaLabelledBy="planner-heading">
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-medium text-[#1F6F78] mb-2">
          Smile &amp; Skin Consultation Planner
        </p>
        <h2
          id="planner-heading"
          className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
        >
          See what your consultation usually involves.
        </h2>
        <p className="mt-3 text-base text-[#5B6B73]">
          Choose a few details below for a calm overview of what the doctor typically checks
          during a first visit.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form */}
        <Reveal className="lg:col-span-5 rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-7">
          <form onSubmit={handleGenerate} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="planner-concern"
                className="block text-sm font-medium text-[#0C2233] mb-2"
              >
                1. What brings you in?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CONCERNS.map((item) => {
                  const selected = concern === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setConcern(item);
                        setValidationError('');
                      }}
                      aria-pressed={selected}
                      className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer min-h-[44px] ${
                        selected
                          ? 'bg-[#1F6F78] text-white border-[#1F6F78]'
                          : 'bg-[#F8FAFA] text-[#0C2233] border-[#0C2233]/12 hover:border-[#1F6F78]/50'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="planner-duration"
                className="block text-sm font-medium text-[#0C2233] mb-1.5"
              >
                2. How long has it been bothering you?
              </label>
              <select
                id="planner-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value as PlannerDuration)}
                className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm sm:text-base text-[#0C2233]"
              >
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-age"
                  className="block text-sm font-medium text-[#0C2233] mb-1.5"
                >
                  3. Patient age group
                </label>
                <select
                  id="planner-age"
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value as PlannerAgeGroup)}
                  className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm text-[#0C2233]"
                >
                  {AGE_GROUPS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-time"
                  className="block text-sm font-medium text-[#0C2233] mb-1.5"
                >
                  4. Preferred visit time
                </label>
                <select
                  id="planner-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value as PlannerVisitTime)}
                  className="w-full min-h-[44px] rounded-xl border border-[#0C2233]/15 bg-[#F8FAFA] px-3.5 py-2 text-sm text-[#0C2233]"
                >
                  {VISIT_TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                className="flex items-center gap-2 text-sm text-[#9B2C2C] bg-[#FFF5F5] border border-[#9B2C2C]/20 rounded-xl px-3.5 py-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{validationError}</span>
              </p>
            )}

            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isLoading ? 'Preparing preview…' : 'Preview Consultation Guide'}</span>
            </Button>

            <p className="text-xs text-[#5B6B73] text-center">
              General information only, not a diagnosis.
            </p>
          </form>
        </Reveal>

        {/* Preview Panel */}
        <div className="lg:col-span-7 space-y-5">
          {isLoading ? (
            <div
              aria-live="polite"
              aria-label="Preparing your consultation preview"
              className="rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-8 space-y-5 animate-pulse"
            >
              <div className="h-4 w-40 bg-[#E6F0EF] rounded" />
              <div className="h-7 w-3/4 bg-[#E6F0EF] rounded" />
              <div className="space-y-2.5 pt-2">
                <div className="h-4 w-full bg-[#E6F0EF]/80 rounded" />
                <div className="h-4 w-5/6 bg-[#E6F0EF]/80 rounded" />
                <div className="h-4 w-2/3 bg-[#E6F0EF]/80 rounded" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="h-28 bg-[#E6F0EF]/60 rounded-xl" />
                <div className="h-28 bg-[#E6F0EF]/60 rounded-xl" />
              </div>
            </div>
          ) : result ? (
            <div aria-live="polite" className="space-y-5">
              {/* Tooth Pain Urgent Note */}
              {result.urgentWarning && (
                <div
                  role="note"
                  className="rounded-2xl bg-[#FFF8F3] border border-[#BFA06A]/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="w-5 h-5 text-[#9C6F2E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[#0C2233]">
                      {result.urgentWarning}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    href={CLINIC_INFO.phone.telHref}
                    onClick={() => trackEvent('cta_call_click', { location: 'planner_urgent' })}
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call Clinic Now</span>
                  </Button>
                </div>
              )}

              {/* Visible Preview Card */}
              <div className="rounded-2xl bg-white border border-[#0C2233]/10 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6B73] mb-2">
                  <span>Consultation Preview · {concern}</span>
                  <span>{result.disclaimer}</span>
                </div>

                <h3 className="font-display text-2xl text-[#0C2233]">
                  {result.consultationType}
                </h3>

                <div className="mt-5">
                  <h4 className="text-sm font-semibold text-[#0C2233]">
                    What the doctor may examine
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm sm:text-[15px] text-[#5B6B73]">
                    {result.whatDoctorMayExamine.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6F78] shrink-0"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl bg-[#E6F0EF]/60 border border-[#0C2233]/8 p-4">
                  <p className="text-xs font-medium text-[#1F6F78]">
                    One General Tip Until Your Visit
                  </p>
                  <p className="mt-1 text-sm text-[#0C2233]">{result.visibleCareTip}</p>
                </div>

                {/* Locked & Blurred Sections */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'What to prepare for your visit', items: result.whatToPrepare },
                    { title: 'Care until your visit', items: result.careUntilVisit },
                  ].map((lockedBlock) => (
                    <div
                      key={lockedBlock.title}
                      className="relative rounded-xl border border-[#0C2233]/10 bg-[#F8FAFA] p-4 overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-sm font-semibold text-[#0C2233]">
                          {lockedBlock.title}
                        </h4>
                        <Lock
                          className="w-4 h-4 text-[#BFA06A] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <ul
                        aria-hidden="true"
                        className="space-y-1.5 text-xs text-[#5B6B73] blur-[5px] select-none pointer-events-none"
                      >
                        {lockedBlock.items.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                      <div className="mt-2 pt-2 border-t border-[#0C2233]/8 flex items-center gap-1.5 text-xs font-medium text-[#1F6F78]">
                        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Shared personally during consultation</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversion CTA Card */}
              <div className="rounded-2xl bg-[#E6F0EF] border border-[#0C2233]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#0C2233]">
                    Get your personalised guidance at a consultation
                  </h3>
                  <p className="mt-1 text-sm text-[#5B6B73]">
                    Your selected concern and preferred timing will be pre-filled for you.
                  </p>
                </div>
                <Button size="lg" onClick={handleBookFromResult}>
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#E6F0EF]/55 border border-[#0C2233]/10 p-8 sm:p-10 text-center">
              <p className="font-display text-2xl text-[#0C2233]">
                Preview your visit in seconds
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#5B6B73] max-w-md mx-auto">
                Select your concern on the left and click &ldquo;Preview Consultation Guide&rdquo;
                to see what the doctor typically examines before you book.
              </p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
