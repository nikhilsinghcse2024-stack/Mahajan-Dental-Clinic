import React from 'react';
import { Calendar, UserRound } from 'lucide-react';
import { DOCTORS, DoctorProfile } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from '../components/ui/Button';
import { Reveal, Section } from '../components/ui/Section';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorName: string) => void;
}

function DoctorPortraitPlaceholder({ doctor }: { doctor: DoctorProfile }) {
  if (doctor.photoUrl) {
    return (
      <img
        src={doctor.photoUrl}
        alt={doctor.photoAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="w-full aspect-[4/3] object-cover rounded-xl"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={doctor.photoAlt}
      className="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-[#E6F0EF] to-[#F8FAFA] border border-[#0C2233]/10 flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-white border border-[#0C2233]/10 flex items-center justify-center text-[#1F6F78] mb-3">
        <UserRound className="w-8 h-8" aria-hidden="true" />
      </div>
      <p className="text-sm font-medium text-[#0C2233]">Doctor Photo Placeholder</p>
      <p className="mt-1 text-xs text-[#5B6B73]">
        TODO: Add verified clinic portrait in site.ts
      </p>
    </div>
  );
}

export function DoctorsSection({ onBookWithDoctor }: DoctorsSectionProps) {
  return (
    <Section id="doctors" tone="mist" ariaLabelledBy="doctors-heading">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-sm font-medium text-[#1F6F78] mb-2">Meet the Doctors</p>
        <h2
          id="doctors-heading"
          className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
        >
          Experienced, approachable care you can speak with freely.
        </h2>
        <p className="mt-3 text-base text-[#5B6B73]">
          Patient reviews highlight Dr. Sonika as well as a long-serving doctor trusted by
          returning patients for over 9 years. Verified degrees and registration numbers are
          marked below for clinic confirmation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {DOCTORS.map((doc, idx) => (
          <Reveal key={doc.id} delay={idx * 0.06}>
            <article className="h-full rounded-2xl bg-[#F8FAFA] border border-[#0C2233]/10 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <DoctorPortraitPlaceholder doctor={doc} />

                <div className="mt-5">
                  <h3 className="font-display text-2xl text-[#0C2233]">{doc.name}</h3>
                  <p className="mt-1 text-sm text-[#1F6F78] font-medium">
                    {doc.roleTitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#5B6B73] leading-relaxed">
                    {doc.focusNote}
                  </p>
                </div>

                {/* Explicit TODO Credential Fields */}
                <dl className="mt-5 pt-4 border-t border-[#0C2233]/10 space-y-2.5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B6B73] shrink-0">Qualifications</dt>
                    <dd className="text-[#0C2233] font-medium sm:text-right">
                      {doc.qualifications}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B6B73] shrink-0">Experience</dt>
                    <dd className="text-[#0C2233] font-medium sm:text-right tabular-nums">
                      {doc.experience}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B6B73] shrink-0">Registration No.</dt>
                    <dd className="text-[#0C2233] font-medium sm:text-right tabular-nums">
                      {doc.registrationNumber}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <Button
                  className="w-full"
                  onClick={() => {
                    trackEvent('doctor_book_click', { doctor: doc.name });
                    onBookWithDoctor(doc.name);
                  }}
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {doc.isPlaceholderProfile || doc.name === 'Doctor name to be confirmed'
                      ? 'Book a Clinic Consultation'
                      : `Book with ${doc.name}`}
                  </span>
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
