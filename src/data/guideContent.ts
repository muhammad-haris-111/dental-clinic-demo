export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface PrepItem {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  treatment: string;
  quote: string;
  isPlaceholder?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const guideContent = {
  hero: {
    eyebrow: 'PATIENT GUIDE',
    title: 'Everything you need, before you visit.',
    lead: 'From your initial diagnostic assessment with Dr. Aamir Rafiq to aftercare, gallery cases, and clinic hours — clear answers in one place.',
    image: '/images/clinic-operatory.jpg',
    alt: 'Dental Surgeons treatment suite prepared for patient consultation',
  },
  journey: {
    eyebrow: '01 · YOUR VISIT MAPPED OUT',
    title: 'Four calm steps from consultation to confidence.',
    image: '/images/dr-aamir-procedure.jpg',
    alt: 'Dr. Aamir Rafiq delivering attentive chairside dental care',
    steps: [
      {
        number: '01',
        title: 'Listen & examine without rush',
        description:
          'We begin with your priorities, concerns, and medical history before conducting a gentle clinical exam and digital radiographs if indicated.',
      },
      {
        number: '02',
        title: 'See what we see',
        description:
          'Intraoral photos and visual comparisons walk you through every finding clearly so nothing feels vague or technical.',
      },
      {
        number: '03',
        title: 'Choose your clear plan',
        description:
          'You receive transparent treatment options, visit count, and itemized costs before scheduling clinical work.',
      },
      {
        number: '04',
        title: 'Precision care & follow-up',
        description:
          'Procedures are paced around comfort, verified for bite balance, and supported by clear post-visit guidance.',
      },
    ] satisfies JourneyStep[],
  },
  prep: {
    eyebrow: '02 · BEFORE YOUR APPOINTMENT',
    title: 'A few things that help.',
    items: [
      {
        number: '01',
        title: 'Eat normally beforehand',
        description: 'Having a light meal before routine or numbed dental appointments helps keep blood sugar steady and comfortable.',
      },
      {
        number: '02',
        title: 'Bring prior X-rays if available',
        description: 'Recent OPG or periapical scans save duplicate imaging and let us compare changes over time.',
      },
      {
        number: '03',
        title: 'Share medication & allergy notes',
        description: 'Let us know about blood thinners, diabetes, blood pressure medication, or anesthetic sensitivities.',
      },
      {
        number: '04',
        title: 'Tell us if you feel anxious',
        description: 'No explanation needed — tell our team on WhatsApp or at reception so we allow extra pacing and topical numbing.',
      },
      {
        number: '05',
        title: 'Arrive 10 minutes early',
        description: 'First visits include a brief registration form so your full slot stays dedicated to Dr. Aamir Rafiq.',
      },
      {
        number: '06',
        title: 'Reference photos welcome',
        description: 'For smile makeovers or veneers, feel free to bring photos showing tooth shapes or brightness you prefer.',
      },
    ] satisfies PrepItem[],
  },
  gallery: {
    eyebrow: '03 · STUDIO & CASE GALLERY',
    title: 'Inside the clinic & real smile outcomes.',
    subtitle: 'Click any frame to enlarge and inspect full clinical details.',
    items: [
      {
        id: 'operatory',
        title: 'Main Clinical Operatory',
        category: 'Clinic Studio',
        caption: 'Ergonomic dental chair, chairside monitor, and sterile delivery unit at Dental Surgeons.',
        image: '/images/clinic-operatory.jpg',
        alt: 'Dental Surgeons main operatory room with dental chair and desk plaque',
      },
      {
        id: 'procedure',
        title: 'Chairside Precision Care',
        category: 'Clinical Team',
        caption: 'Dr. Aamir Rafiq performing precision dental work with protective visor and assistant support.',
        image: '/images/dr-aamir-procedure.jpg',
        alt: 'Dr. Aamir Rafiq treating a patient in full PPE',
      },
      {
        id: 'case-1',
        title: 'Anterior Smile Restoration',
        category: 'Before & After · Case 01',
        caption: 'Natural incisal alignment, shade harmonization, and conservative composite/ceramic artistry by Dr. Aamir Rafiq.',
        image: '/images/case-smile-1.jpg',
        alt: 'Before and after anterior tooth restoration by Dr. Aamir Rafiq',
      },
      {
        id: 'case-2',
        title: 'Full-Arch Smile Rehabilitation',
        category: 'Before & After · Case 02',
        caption: 'Comprehensive upper and lower arch restoration resolving spacing, discoloration, and occlusal wear.',
        image: '/images/case-smile-2.jpg',
        alt: 'Full-arch clinical before and after transformation by Dr. Aamir Rafiq',
      },
      {
        id: 'case-3',
        title: 'Cosmetic Smile Makeover',
        category: 'Before & After · Case 03',
        caption: 'Symmetrical brightness and natural tooth contour restoration tailored to lip dynamics.',
        image: '/images/case-smile-3.jpg',
        alt: 'Before and after cosmetic smile transformation by Dr. Aamir Rafiq',
      },
    ] satisfies GalleryItem[],
  },
  reviews: {
    eyebrow: '04 · PATIENT FEEDBACK',
    title: 'What patients say.',
    note: 'Placeholder testimonial cards — replace with your verified Google Reviews or patient quotes.',
    items: [
      {
        id: 'r1',
        author: 'Patient Review Slot 01',
        treatment: 'Cosmetic Restoration',
        quote:
          'Placeholder review: Share a verified patient testimonial highlighting Dr. Aamir Rafiq’s calm approach and natural aesthetic results.',
        isPlaceholder: true,
      },
      {
        id: 'r2',
        author: 'Patient Review Slot 02',
        treatment: 'Root Canal & Crown',
        quote:
          'Placeholder review: Share patient feedback about painless treatment, clear pricing explanation, and clinic hygiene.',
        isPlaceholder: true,
      },
      {
        id: 'r3',
        author: 'Patient Review Slot 03',
        treatment: 'Full Smile Rehabilitation',
        quote:
          'Placeholder review: Add a verified patient story describing their consultation and before/after confidence.',
        isPlaceholder: true,
      },
    ] satisfies ReviewItem[],
  },
  faq: {
    eyebrow: '05 · COMMON QUESTIONS',
    title: 'Clear answers before you book.',
    items: [
      {
        question: 'How do I book an appointment with Dr. Aamir Rafiq?',
        answer:
          'You can submit your details on our Contact page or message us directly on WhatsApp. Our coordinator will confirm the earliest available consultation slot.',
      },
      {
        question: 'Do you accept urgent or emergency dental visits?',
        answer:
          'Yes. Patients experiencing severe toothache, swelling, trauma, or a broken crown/filling can call or WhatsApp for priority same-day triage.',
      },
      {
        question: 'Will I see a treatment plan and cost estimate before starting?',
        answer:
          'Always. After your diagnostic examination and any required X-rays, Dr. Aamir Rafiq outlines every option along with clear timelines and fees before treatment begins.',
      },
      {
        question: 'How long do cosmetic veneers or smile restorations take?',
        answer:
          'Direct composite edge bonding can often be completed in a single visit. Custom porcelain veneers and crowns typically take 2 to 3 visits over 7 to 14 days.',
      },
      {
        question: 'What sterilization standards does Dental Surgeons follow?',
        answer:
          'All reusable instruments undergo ultrasonic cleaning, individual pouching, and vacuum autoclave sterilization, paired with single-use disposable barriers for every patient.',
      },
      {
        question: 'Can anxious patients request gentler pacing or extra numbing?',
        answer:
          'Yes. Please mention dental anxiety when booking so we schedule extra time, use topical numbing gel beforehand, and explain each step at your pace.',
      },
    ] satisfies FaqItem[],
  },
};
