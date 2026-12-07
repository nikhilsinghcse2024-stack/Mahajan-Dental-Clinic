export type PlannerConcern =
  | 'Tooth pain'
  | 'Cleaning and check-up'
  | 'Cosmetic smile'
  | 'Braces or alignment'
  | 'Missing tooth'
  | 'Skin concern';

export type PlannerDuration =
  | 'Just started (1–2 days)'
  | 'A few weeks'
  | 'A few months or longer';

export type PlannerAgeGroup = 'Child / Teen' | 'Adult' | 'Senior (60+)';

export type PlannerVisitTime =
  | 'Afternoon (12:00 PM – 4:30 PM)'
  | 'Evening (6:00 PM – 9:00 PM, Mon/Wed–Sat)';

export interface PlannerInput {
  concern: PlannerConcern;
  duration: PlannerDuration;
  ageGroup: PlannerAgeGroup;
  preferredTime: PlannerVisitTime;
}

export interface PlannerResult {
  consultationType: string;
  whatDoctorMayExamine: string[];
  visibleCareTip: string;
  whatToPrepare: string[];
  careUntilVisit: string[];
  urgentWarning: string | null;
  disclaimer: string;
}

const BASE_PLANS: Record<PlannerConcern, Omit<PlannerResult, 'urgentWarning' | 'disclaimer'>> = {
  'Tooth pain': {
    consultationType: 'Focused Dental Pain & Sensitivity Assessment',
    whatDoctorMayExamine: [
      'A gentle visual check of the sore tooth, surrounding gums, and bite contact.',
      'Checking whether sensitivity comes from enamel wear, a cavity, or deeper nerve irritation.',
      'Reviewing whether a diagnostic dental X-ray may help see beneath the surface.',
    ],
    visibleCareTip:
      'Until your visit, chew on the comfortable side and rinse gently with lukewarm plain water after meals.',
    whatToPrepare: [
      'Note whether hot, cold, or biting triggers the discomfort most.',
      'Bring any recent dental prescriptions or X-rays if you have them.',
      'Keep a list of any regular medicines or allergies ready for the doctor.',
    ],
    careUntilVisit: [
      'Avoid very hot, icy-cold, hard, or sticky foods on the sensitive side.',
      'Brush gently with a soft toothbrush and avoid poking the area.',
      'Seek direct phone advice before taking any new over-the-counter remedies.',
    ],
  },
  'Cleaning and check-up': {
    consultationType: 'Routine Oral Check-Up & Hygiene Consultation',
    whatDoctorMayExamine: [
      'Examination of all teeth, fillings, and gum margins for plaque or tartar build-up.',
      'Checking gum comfort and any early areas of staining or sensitivity.',
      'Reviewing your daily brushing and interdental care routine.',
    ],
    visibleCareTip:
      'Continue gentle brushing twice daily for two minutes with a soft-bristled brush before your appointment.',
    whatToPrepare: [
      'Think about any mild bleeding, sensitivity, or food-trapping spots you have noticed.',
      'Share approximately how long it has been since your last dental check-up.',
      'Mention any dry mouth or ongoing medical conditions during intake.',
    ],
    careUntilVisit: [
      'Rinse with plain water after tea, coffee, or snacks.',
      'Avoid aggressive horizontal scrubbing along the gumline.',
      'Floss gently once daily where comfortable.',
    ],
  },
  'Cosmetic smile': {
    consultationType: 'Smile & Esthetic Dental Consultation',
    whatDoctorMayExamine: [
      'Listening to what aspects of tooth shade, shape, or symmetry you would like to discuss.',
      'Checking enamel thickness, gum health, and existing fillings first.',
      'Discussing conservative, proportional options suited to your teeth.',
    ],
    visibleCareTip:
      'Rinsing with plain water after staining drinks like tea or coffee helps protect natural tooth brightness.',
    whatToPrepare: [
      'Write down the specific changes you are curious about (colour, chips, gaps).',
      'Let the doctor know if you have an upcoming family event or timeline in mind.',
      'Share any past history of tooth sensitivity.',
    ],
    careUntilVisit: [
      'Avoid abrasive home powders or lemon/charcoal scrubs on enamel.',
      'Maintain gentle daily brushing and flossing.',
      'Stay hydrated with plain water between meals.',
    ],
  },
  'Braces or alignment': {
    consultationType: 'Orthodontic Alignment & Bite Evaluation',
    whatDoctorMayExamine: [
      'Assessment of upper and lower tooth spacing, crowding, and jaw bite balance.',
      'Checking gum support and oral hygiene readiness prior to alignment care.',
      'Discussing removable or fixed appliance approaches and routine follow-up intervals.',
    ],
    visibleCareTip:
      'Keeping teeth and gums clean around crowded areas makes your orthodontic evaluation smoother.',
    whatToPrepare: [
      'Bring any earlier dental casts, scans, or orthodontic opinions if available.',
      'Note whether jaw clicking, bite discomfort, or appearance is your main priority.',
      'Consider whether afternoon or evening follow-up visits fit your school or work schedule.',
    ],
    careUntilVisit: [
      'Avoid biting hard objects like pens, ice, or nutshells.',
      'Brush carefully around overlapping teeth at night.',
      'Keep regular routine dental hygiene habits steady.',
    ],
  },
  'Missing tooth': {
    consultationType: 'Restorative Replacement Consultation',
    whatDoctorMayExamine: [
      'Checking the gap, neighbouring teeth stability, and gum contour.',
      'Evaluating chewing balance and discussing suitable restorative paths.',
      'Assessing whether supporting imaging is needed before planning next steps.',
    ],
    visibleCareTip:
      'Keep the gum area around the gap clean with gentle brushing and plain-water rinses after eating.',
    whatToPrepare: [
      'Share roughly when the tooth was lost or removed.',
      'Bring any old dentures, bridges, or previous X-rays you may have.',
      'Mention conditions such as diabetes or blood-thinning medications.',
    ],
    careUntilVisit: [
      'Chew slowly and distribute food evenly without straining neighbouring teeth.',
      'Keep neighbouring teeth well brushed to protect gum support.',
      'Avoid trying to adjust any loose old dental appliance yourself.',
    ],
  },
  'Skin concern': {
    consultationType: 'Private Facial Esthetic & Skin Care Consultation',
    whatDoctorMayExamine: [
      'Discussing your skin history, daily routine, and what changes you have noticed.',
      'Careful visual assessment under good lighting to understand skin type and sensitivity.',
      'Outlining realistic, step-by-step clinical and home-care possibilities.',
    ],
    visibleCareTip:
      'Use a mild, fragrance-free cleanser and broad-spectrum daytime sun protection until your consultation.',
    whatToPrepare: [
      'Bring photos or names of the face washes, creams, or prescriptions you currently use.',
      'Note how long the concern has lasted and whether sun exposure or weather affects it.',
      'Share any history of skin allergies or sensitivities.',
    ],
    careUntilVisit: [
      'Avoid trying multiple new active serums or harsh scrubs right before your visit.',
      'Do not pick or squeeze blemishes or dry patches.',
      'Come with clean skin or light sunscreen if convenient for visual check-up.',
    ],
  },
};

export function buildLocalPlannerResult(input: PlannerInput): PlannerResult {
  const base = BASE_PLANS[input.concern];

  const ageTailoredExamine = [...base.whatDoctorMayExamine];
  if (input.ageGroup === 'Senior (60+)') {
    ageTailoredExamine.push(
      'Extra care for comfort, dry mouth, existing dental work, and current medications.'
    );
  } else if (input.ageGroup === 'Child / Teen') {
    ageTailoredExamine.push(
      'Calm, unhurried pace with clear explanation for both the young patient and parent.'
    );
  }

  const durationNote =
    input.duration === 'A few months or longer'
      ? `Because this has been present for ${input.duration.toLowerCase()}, the doctor may also discuss longer-term maintenance.`
      : null;

  const whatToPrepare = durationNote
    ? [durationNote, ...base.whatToPrepare.slice(0, 2)]
    : base.whatToPrepare;

  return {
    consultationType: base.consultationType,
    whatDoctorMayExamine: ageTailoredExamine,
    visibleCareTip: base.visibleCareTip,
    whatToPrepare,
    careUntilVisit: base.careUntilVisit,
    urgentWarning:
      input.concern === 'Tooth pain'
        ? 'If you have severe pain, swelling or fever, please call the clinic now.'
        : null,
    disclaimer: 'General information only, not a diagnosis.',
  };
}

/**
 * Waits ~1.2s for calm skeleton transition, optionally tries server-side Gemini
 * wording refinement, and ALWAYS falls back silently to buildLocalPlannerResult.
 */
export async function generatePlannerPreview(input: PlannerInput): Promise<PlannerResult> {
  const localResult = buildLocalPlannerResult(input);
  const minDelayPromise = new Promise<void>((resolve) => setTimeout(resolve, 1150));

  const apiPromise = (async (): Promise<PlannerResult | null> => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);
      const res = await fetch('/api/planner-enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) return null;
      const data = await res.json();
      if (
        data &&
        typeof data.consultationType === 'string' &&
        typeof data.visibleCareTip === 'string' &&
        Array.isArray(data.whatDoctorMayExamine)
      ) {
        return {
          ...localResult,
          consultationType: data.consultationType,
          visibleCareTip: data.visibleCareTip,
          whatDoctorMayExamine: data.whatDoctorMayExamine.slice(0, 4),
        };
      }
      return null;
    } catch {
      return null;
    }
  })();

  const [enhanced] = await Promise.all([apiPromise, minDelayPromise]);
  return enhanced ?? localResult;
}
