/**
 * ============================================================================
 * MAHAJAN MULTISPECIALITY DENTAL & FACIAL ESTHETIC CENTER — SITE CONTENT CONFIG
 * ============================================================================
 *
 * All editable copy, clinic hours, treatments, doctors, reviews, FAQs, and
 * integration endpoints live in this single file.
 *
 * COMPLIANCE NOTE FOR CLINIC OWNER:
 * Before publishing, review all copy, treatment titles, fee notes, doctor
 * credentials, and optional media against applicable Dental Council of India
 * (DCI) and National Medical Commission / state advertising guidelines.
 * Ensure no exaggerated claims, guarantees, or unconsented patient photos
 * are enabled.
 */

export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface ShiftWindow {
  /** 24-hour HH:MM format, e.g. "12:00" */
  start: string;
  /** 24-hour HH:MM format, e.g. "16:30" */
  end: string;
  label: string;
}

export interface DaySchedule {
  key: DayKey;
  dayName: string;
  shortName: string;
  shifts: ShiftWindow[];
  note?: string;
}

export interface TreatmentItem {
  id: string;
  title: string;
  category: 'dental' | 'esthetic';
  /** Marked as placeholder until confirmed by the clinic */
  isPlaceholderContent: boolean;
  shortDescription: string;
  feeNote: string;
  whatToExpect: string[];
  typicalVisitNote: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  roleTitle: string;
  /** TODO: Replace with verified clinic photo path when ready */
  photoUrl: string | null;
  photoAlt: string;
  /** TODO: Fill verified qualifications (e.g., BDS, MDS) */
  qualifications: string;
  /** TODO: Fill verified years of clinical experience */
  experience: string;
  /** TODO: Fill verified State Dental Council / Medical registration number */
  registrationNumber: string;
  focusNote: string;
  isPlaceholderProfile: boolean;
}

export interface GoogleReviewItem {
  id: string;
  /** Verbatim Google review text — do not alter spelling or wording */
  quote: string;
  rating: number;
  /** TODO: Replace with actual reviewer initials/name if approved, or keep as "Google Reviewer" */
  reviewerName: string;
  sourceLabel: 'Google Review';
  patientContextNote?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export interface PatientTipItem {
  id: string;
  title: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface ApproachItem {
  id: string;
  index: string;
  title: string;
  description: string;
  reviewBasis: string;
}

export const CLINIC_INFO = {
  fullName: 'Mahajan Multispeciality Dental & Facial Esthetic Center',
  shortName: 'Mahajan Dental & Facial Esthetic Center',
  address: {
    line1: '387, Opposite Church, Sadar Bazar',
    line2: 'Agra Cantt, Idgah Colony',
    cityStatePin: 'Agra, Uttar Pradesh 282001',
    full: '387, Opposite Church, Sadar Bazar, Agra Cantt, Idgah Colony, Agra, Uttar Pradesh 282001',
    landmark: 'Opposite Church, Sadar Bazar',
    shortSnippet: '387, Opp. Church, Sadar Bazar, Agra Cantt',
  },
  phone: {
    display: '+91 98374 46288',
    telHref: 'tel:+919837446288',
    whatsappNumber: '919837446288',
  },
  googleRating: {
    score: '4.6',
    reviewCount: 16,
    label: '4.6 Google Rating',
    reviewsLabel: '16 Reviews',
    // TODO: Replace with exact Google Maps / Google Business Profile reviews URL
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Mahajan+Multispeciality+Dental+Facial+Esthetic+Center+387+Sadar+Bazar+Agra',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=387+Sadar+Bazar+Agra+Cantt+Idgah+Colony+Agra+282001',
    embedUrl:
      'https://www.google.com/maps?q=387+Sadar+Bazar+Agra+Cantt+Idgah+Colony+Agra+282001&output=embed',
  },
  integrations: {
    /**
     * TODO: Paste your deployed Google Apps Script Web App URL here to log
     * appointment requests directly into a Google Sheet.
     * Leave empty if you only want WhatsApp handoff.
     */
    bookingWebhookUrl: '',
  },
  compliance: {
    /**
     * IMPORTANT: Keep false by default.
     * Only enable if permitted under applicable Dental Council guidelines and
     * with written, verifiable patient consent on file.
     */
    enableBeforeAfterGallery: false,
    beforeAfterNote: 'Only enable if permitted and with written patient consent.',
    footerDisclaimer:
      'Information on this website is for general awareness and is not a substitute for professional medical or dental advice. Treatment decisions are made after clinical examination.',
    urgentCareNote: 'For urgent pain, swelling, or fever, please call the clinic directly.',
  },
} as const;

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/dental_consultation_suite_1796585883785.jpg',
  facialEstheticsSuite: '/src/assets/images/facial_esthetics_suite_1796585884436.jpg',
  oralCareFlatlay: '/src/assets/images/oral_care_flatlay_1796585885117.jpg',
} as const;

/**
 * Exact split-shift clinic schedule (IST / Asia/Kolkata).
 * Mon, Wed, Thu, Fri, Sat: 12:00 PM - 4:30 PM & 6:00 PM - 9:00 PM
 * Tue, Sun: 12:00 PM - 4:30 PM only
 */
export const CLINIC_HOURS: DaySchedule[] = [
  {
    key: 'monday',
    dayName: 'Monday',
    shortName: 'Mon',
    shifts: [
      { start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' },
      { start: '18:00', end: '21:00', label: '6:00 PM – 9:00 PM' },
    ],
  },
  {
    key: 'tuesday',
    dayName: 'Tuesday',
    shortName: 'Tue',
    shifts: [{ start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' }],
    note: 'Evening closed',
  },
  {
    key: 'wednesday',
    dayName: 'Wednesday',
    shortName: 'Wed',
    shifts: [
      { start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' },
      { start: '18:00', end: '21:00', label: '6:00 PM – 9:00 PM' },
    ],
  },
  {
    key: 'thursday',
    dayName: 'Thursday',
    shortName: 'Thu',
    shifts: [
      { start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' },
      { start: '18:00', end: '21:00', label: '6:00 PM – 9:00 PM' },
    ],
  },
  {
    key: 'friday',
    dayName: 'Friday',
    shortName: 'Fri',
    shifts: [
      { start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' },
      { start: '18:00', end: '21:00', label: '6:00 PM – 9:00 PM' },
    ],
  },
  {
    key: 'saturday',
    dayName: 'Saturday',
    shortName: 'Sat',
    shifts: [
      { start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' },
      { start: '18:00', end: '21:00', label: '6:00 PM – 9:00 PM' },
    ],
  },
  {
    key: 'sunday',
    dayName: 'Sunday',
    shortName: 'Sun',
    shifts: [{ start: '12:00', end: '16:30', label: '12:00 PM – 4:30 PM' }],
    note: 'Evening closed',
  },
];

export const APPROACH_PILLARS: ApproachItem[] = [
  {
    id: 'listening',
    index: '01',
    title: 'Patient-First Listening',
    description:
      'Every visit begins by hearing your concerns calmly without rushing, so you feel comfortable sharing what is bothering you.',
    reviewBasis: 'Reflected in patient feedback about listening carefully to concerns',
  },
  {
    id: 'clarity',
    index: '02',
    title: 'Clear, Easy Explanations',
    description:
      'Options, steps, and expected timelines are explained in plain language before any procedure begins.',
    reviewBasis: 'Based on reviews noting treatment in an easy, understandable manner',
  },
  {
    id: 'manner',
    index: '03',
    title: 'Polite, Humble & Friendly Care',
    description:
      'A calm chairside manner designed to put nervous visitors, families, and older patients at ease.',
    reviewBasis: 'Patients consistently describe the doctors as polite, humble, and friendly',
  },
  {
    id: 'continuity',
    index: '04',
    title: 'Long-Term Patient Trust',
    description:
      'Care focused on lasting function and follow-up continuity—supporting returning patients across years.',
    reviewBasis: 'Including feedback from a 9-year returning patient with no complaints',
  },
];

/**
 * TODO: Confirm exact treatment scope, descriptions, and consultation fees
 * with the clinic before publishing.
 */
export const DENTAL_TREATMENTS: TreatmentItem[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    category: 'dental',
    isPlaceholderContent: true,
    shortDescription:
      'Routine oral examinations, scaling and cleaning, and tooth-coloured fillings—confirm exact scope with clinic.',
    feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
    whatToExpect: [
      'Visual examination of teeth, gums, and bite alignment.',
      'Discussion of oral hygiene habits and any areas of sensitivity.',
      'Plain-language explanation of whether cleaning or restorative care is advised.',
    ],
    typicalVisitNote: 'Placeholder guide — confirm session duration with clinic',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    category: 'dental',
    isPlaceholderContent: true,
    shortDescription:
      'Evaluation and endodontic care for deeply decayed or sensitive teeth—confirm exact protocol with clinic.',
    feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
    whatToExpect: [
      'Clinical check-up and diagnostic imaging as advised by the doctor.',
      'Step-by-step explanation of the number of visits and comfort measures.',
      'Guidance on post-visit protection such as a crown if clinically indicated.',
    ],
    typicalVisitNote: 'Placeholder guide — confirm number of sittings with clinic',
  },
  {
    id: 'braces-aligners',
    title: 'Braces & Aligners',
    category: 'dental',
    isPlaceholderContent: true,
    shortDescription:
      'Orthodontic assessment for spacing, crowding, or bite alignment for teens and adults—confirm options with clinic.',
    feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
    whatToExpect: [
      'Assessment of jaw balance, tooth positioning, and bite contact.',
      'Overview of suitable appliance types and periodic adjustment visits.',
      'Realistic discussion of care routines during orthodontic wear.',
    ],
    typicalVisitNote: 'Placeholder guide — confirm appliance types with clinic',
  },
  {
    id: 'implants-crowns',
    title: 'Dental Implants & Crowns',
    category: 'dental',
    isPlaceholderContent: true,
    shortDescription:
      'Restorative evaluation for missing or weakened teeth using crowns, bridges, or implants—confirm with clinic.',
    feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
    whatToExpect: [
      'Examination of gum health, neighbouring teeth, and supporting bone.',
      'Comparison of replacement choices tailored to your oral health.',
      'Transparent breakdown of stages and follow-up check-ups.',
    ],
    typicalVisitNote: 'Placeholder guide — confirm crown/implant options with clinic',
  },
  {
    id: 'smile-design',
    title: 'Smile Design & Cosmetic Dentistry',
    category: 'dental',
    isPlaceholderContent: true,
    shortDescription:
      'Conservative aesthetic dental care for staining, chips, or uneven tooth contours—confirm services with clinic.',
    feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
    whatToExpect: [
      'Conversation about what you would like to change or preserve.',
      'Examination of enamel health before discussing cosmetic options.',
      'Review of realistic, proportionate aesthetic possibilities.',
    ],
    typicalVisitNote: 'Placeholder guide — confirm cosmetic offerings with clinic',
  },
];

/**
 * TODO: Confirm exact facial esthetic services offered at the center.
 */
export const FACIAL_ESTHETICS_CATEGORY: TreatmentItem = {
  id: 'facial-esthetics',
  title: 'Facial Esthetics & Skin Care',
  category: 'esthetic',
  isPlaceholderContent: true,
  shortDescription:
    'Consultation-led skin and facial esthetic care offered alongside dental services—confirm exact procedures with clinic.',
  feeNote: 'Consultation fee: Rs XXX (confirm with clinic)',
  whatToExpect: [
    'Private assessment of skin concerns, medical history, and daily routine.',
    'Clear explanation of suitable in-clinic options and home care steps.',
    'Realistic discussion of timelines and follow-up reviews.',
  ],
  typicalVisitNote: 'Placeholder guide — confirm specific facial esthetic treatments with clinic',
};

export const FACIAL_ESTHETIC_PLACEHOLDER_TOPICS = [
  {
    title: 'Skin Quality & Texture Consultation',
    note: 'Placeholder — confirm specific services with clinic',
  },
  {
    title: 'Pigmentation & Tone Assessment',
    note: 'Placeholder — confirm specific services with clinic',
  },
  {
    title: 'Acne & Scar Support Care',
    note: 'Placeholder — confirm specific services with clinic',
  },
  {
    title: 'Facial Rejuvenation Consultation',
    note: 'Placeholder — confirm specific services with clinic',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-sonika',
    name: 'Doctor name to be confirmed',
    roleTitle: 'Dentist (role/designation to be confirmed with clinic)',
    // TODO: Upload verified clinic portrait and set path here
    photoUrl: null,
    photoAlt: 'Portrait placeholder for Dr. Sonika at Mahajan Dental & Facial Esthetic Center',
    qualifications: 'TODO: Add verified degree(s) — e.g., BDS / MDS (confirm with clinic)',
    experience: 'TODO: Add verified years in practice (confirm with clinic)',
    registrationNumber: 'TODO: Add State Dental Council Reg. No.',
    focusNote:
      'Mentioned by patients on Google for being understanding, friendly, listening carefully, and treating in an easy manner.',
    isPlaceholderProfile: false,
  },
  {
    id: 'doctor-two-placeholder',
    name: 'Doctor name to be confirmed',
    roleTitle: 'Senior / Associate Doctor (confirm name and specialty)',
    // TODO: Upload verified clinic portrait and set path here
    photoUrl: null,
    photoAlt: 'Portrait placeholder for second doctor at Mahajan Dental & Facial Esthetic Center',
    qualifications: 'TODO: Add verified degree(s) (confirm with clinic)',
    experience: 'TODO: Add verified years in practice (confirm with clinic)',
    registrationNumber: 'TODO: Add Dental / Medical Council Reg. No.',
    focusNote:
      'Patient reviews also reference a long-serving male doctor trusted over 9 years; update this profile with his verified name and credentials.',
    isPlaceholderProfile: true,
  },
];

/**
 * VERBATIM Google Reviews (unedited text, including original spelling).
 * Do not rewrite or embellish.
 */
export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'review-1',
    quote:
      'The best Dentist Doctor I ever met... Very polite, understanding nd humble... Iam his client from last 9yrs nd not a single complaint regarding his work... Salute to such Doctors',
    rating: 5,
    // TODO: Confirm reviewer name or keep as Google Reviewer
    reviewerName: 'Google Reviewer',
    sourceLabel: 'Google Review',
  },
  {
    id: 'review-2',
    quote: 'Excellent Doctor with great skills',
    rating: 5,
    // TODO: Confirm reviewer name or keep as Google Reviewer
    reviewerName: 'Google Reviewer',
    sourceLabel: 'Google Review',
  },
  {
    id: 'review-3',
    quote:
      "Dr. Sonika is really understanding and friendly. She listens to their patient's problem and treat accordingly in an easy mannner.",
    rating: 5,
    // TODO: Confirm reviewer name or keep as Google Reviewer
    reviewerName: 'Google Reviewer',
    sourceLabel: 'Google Review',
  },
  {
    id: 'review-4',
    quote: 'Seriously very understanding dr.',
    rating: 5,
    // TODO: Confirm reviewer name or keep as Google Reviewer
    reviewerName: 'Google Reviewer',
    sourceLabel: 'Google Review',
  },
];

export const FIRST_VISIT_STEPS = [
  {
    step: '01',
    title: 'Request Your Slot',
    description:
      'Choose an afternoon or evening window that fits our Sadar Bazar clinic hours and confirm via WhatsApp or phone.',
  },
  {
    step: '02',
    title: 'Consultation & Examination',
    description:
      'Share your concerns unhurriedly while the doctor performs a clinical check-up and reviews any past records.',
  },
  {
    step: '03',
    title: 'Options Explained Clearly',
    description:
      'Receive a plain-language explanation of findings, suitable next steps, and estimated visit schedule before proceeding.',
  },
  {
    step: '04',
    title: 'Guided Follow-Up',
    description:
      'Clear aftercare instructions and periodic review visits so you feel supported beyond the initial appointment.',
  },
];

export const WHAT_TO_BRING = [
  'Any previous dental X-rays, prescriptions, or skin care records',
  'A list of current medicines or ongoing health conditions',
  'A valid photo ID (helpful for registration)',
];

export const PATIENT_CARE_TIPS: PatientTipItem[] = [
  {
    id: 'tip-brushing',
    title: 'Gentle Twice-Daily Brushing',
    summary:
      'Use a soft-bristled brush for two minutes morning and night with light pressure to protect gums and enamel.',
  },
  {
    id: 'tip-interdental',
    title: 'Clean Between Teeth Daily',
    summary:
      'Floss or interdental brushes reach food particles and plaque between teeth where regular bristles cannot.',
  },
  {
    id: 'tip-checkups',
    title: 'Do Not Wait for Discomfort',
    summary:
      'Periodic dental check-ups help spot early wear, cavities, or gum irritation before they become urgent.',
  },
  {
    id: 'tip-sugar',
    title: 'Mind Frequent Sugary Sips',
    summary:
      'Rinsing with plain water after sweet tea, snacks, or acidic drinks helps reduce lingering residue on teeth.',
  },
  {
    id: 'tip-skin-sun',
    title: 'Daily Sun Protection',
    summary:
      'Consistent broad-spectrum sun protection supports balanced skin tone alongside any clinical skin routine.',
  },
  {
    id: 'tip-post-visit',
    title: 'Post-Visit Care Instructions',
    summary:
      'Placeholder — follow the specific eating, rinsing, or skincare guidance given by your doctor after your visit.',
    isPlaceholder: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-book',
    question: 'How do I book an appointment?',
    answer:
      'You can request a preferred date and time slot directly through the booking form on this page, send a message on WhatsApp, or call +91 98374 46288 during clinic hours.',
  },
  {
    id: 'faq-fee',
    question: 'What is the consultation fee?',
    answer:
      'Placeholder: Consultation fee is Rs XXX (please confirm the exact consultation fee with the clinic reception when confirming your appointment on call or WhatsApp).',
    isPlaceholder: true,
  },
  {
    id: 'faq-first-visit',
    question: 'What happens during the first visit?',
    answer:
      'The doctor listens to your concerns, carries out a clinical examination, reviews any previous reports you bring, and explains suitable next steps clearly before any treatment is started.',
  },
  {
    id: 'faq-children',
    question: 'Are children and elderly patients welcome?',
    answer:
      'Placeholder: Yes, family members of all age groups are welcome—please confirm specific paediatric dental scheduling with the clinic on call or WhatsApp.',
    isPlaceholder: true,
  },
  {
    id: 'faq-payment',
    question: 'What payment options are accepted?',
    answer:
      'Placeholder: Cash and UPI/digital payment options are typically used—please confirm accepted payment methods and card availability directly with the clinic desk.',
    isPlaceholder: true,
  },
  {
    id: 'faq-hygiene',
    question: 'What sterilisation and hygiene practices are followed?',
    answer:
      'Placeholder: Standard clinical hygiene and instrument sterilisation protocols are maintained—feel free to ask the clinic team about their sterilisation workflow during your visit (confirm specifics with clinic).',
    isPlaceholder: true,
  },
  {
    id: 'faq-tooth-pain',
    question: 'What should I do if I have sudden tooth pain?',
    answer:
      'Rinse gently with lukewarm water and avoid chewing on the sore side. If you have severe pain, facial swelling, or fever, please call +91 98374 46288 directly rather than waiting for an online slot.',
  },
  {
    id: 'faq-hours',
    question: 'What are the clinic timings and which evenings are closed?',
    answer:
      'On Monday, Wednesday, Thursday, Friday, and Saturday we are open 12:00 PM – 4:30 PM and 6:00 PM – 9:00 PM. On Tuesday and Sunday we are open 12:00 PM – 4:30 PM only (closed in the evening).',
  },
  {
    id: 'faq-followup',
    question: 'How are follow-up visits scheduled?',
    answer:
      'At the end of your consultation or procedure, the doctor lets you know if a follow-up check is needed and helps you pick a convenient afternoon or evening slot.',
  },
];

export const SITE_METADATA_TODO = {
  placeholderChecklist: [
    'Doctor photos, degrees, years of experience, and registration numbers for Dr. Sonika and the second doctor profile',
    'Exact consultation fee (currently Rs XXX) and payment/insurance details',
    'Confirmed list of specific Dental treatments and Facial Esthetic procedures offered',
    'Exact Google Business Profile reviews URL and Google Apps Script webhook URL (if using Google Sheets logging)',
    'Paediatric scheduling, sterilisation summary wording, and post-visit care instructions',
    'Optional: Before/After gallery remains OFF by default — only enable if permitted and with written patient consent',
  ],
};
