import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/site';
import { Section } from '../components/ui/Section';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = GOOGLE_REVIEWS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const activeReview = GOOGLE_REVIEWS[activeIndex];

  return (
    <Section id="reviews" tone="mist" ariaLabelledBy="reviews-heading">
      <div className="mb-10">
        <div>
          <h2
            id="reviews-heading"
            className="font-display text-3xl sm:text-4xl text-[#0C2233] leading-tight"
          >
            Words shared by patients on Google.
          </h2>
        </div>
      </div>

      {/* Accessible Verbatim Review Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Patient Google Reviews"
        className="rounded-2xl bg-[#F8FAFA] border border-[#0C2233]/10 p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#0C2233]/8">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-0.5 text-[#BFA06A]"
              aria-label={`${activeReview.rating} out of 5 stars`}
            >
              {Array.from({ length: activeReview.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#BFA06A]" aria-hidden="true" />
              ))}
            </div>
            <span className="text-xs font-medium text-[#5B6B73]">
              {activeReview.sourceLabel}
            </span>
          </div>

          <span className="text-xs text-[#5B6B73] tabular-nums">
            Review {activeIndex + 1} of {total}
          </span>
        </div>

        <blockquote className="my-7 sm:my-9">
          <p className="font-display text-xl sm:text-2xl lg:text-[28px] text-[#0C2233] leading-snug">
            &ldquo;{activeReview.quote}&rdquo;
          </p>
        </blockquote>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#0C2233]/8">
          <div>
            <p className="text-sm font-medium text-[#0C2233]">
              {activeReview.reviewerName}
            </p>
            <p className="text-xs text-[#5B6B73]">
              Verbatim patient quote · Reviewer name marked TODO in site.ts
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose review">
              {GOOGLE_REVIEWS.map((review, idx) => (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show review ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-[#1F6F78]'
                      : 'w-2.5 bg-[#0C2233]/20 hover:bg-[#0C2233]/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 ml-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-xl border border-[#0C2233]/15 bg-white flex items-center justify-center text-[#0C2233] hover:bg-[#E6F0EF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="w-11 h-11 rounded-xl border border-[#0C2233]/15 bg-white flex items-center justify-center text-[#0C2233] hover:bg-[#E6F0EF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
