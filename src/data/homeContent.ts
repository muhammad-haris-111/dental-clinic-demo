export interface StatItem {
  value: string;
  label: string;
}

export interface ApproachCase {
  code: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServiceCardItem {
  number: string;
  category: 'DENTISTRY' | 'RESTORATIVE' | 'SURGERY' | 'AESTHETICS';
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
}

export interface DoctorItem {
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
  isPlaceholder?: boolean;
}

export interface TechItem {
  title: string;
  category: string;
  description: string;
  icon: 'scan' | 'xray' | 'camera' | 'shield' | 'sparkles';
  image: string;
  alt: string;
}

export const homeContent = {
  hero: {
    eyebrow: 'DR. AAMIR RAFIQ · DENTAL SURGEONS',
    headlineStart: 'Dental care, redesigned ',
    headlineAccent: 'from the chair up.',
    subcopy:
      'Precision cosmetic dentistry, restorative rehabilitation, and gentle surgical care led by Dr. Aamir Rafiq — designed around clinical clarity and lasting natural aesthetics.',
    primaryCta: { label: 'Schedule a Consultation', href: '/contact-us' },
    secondaryCta: { label: 'Message on WhatsApp', href: 'https://wa.me/923000000000' },
    backdropImage: '/images/clinic-operatory.jpg',
    backdropAlt: 'Dental Surgeons modern clinical operatory room with dental chair and brand plaque',
  },
  stats: [
    { value: '100%', label: 'Sterile Surgical Protocol' },
    { value: '1:1', label: 'Lead Surgeon Planning' },
    { value: 'Digital', label: 'Precision Diagnostics' },
    { value: 'Same-Week', label: 'Consultation Access' },
  ] satisfies StatItem[],
  welcome: {
    eyebrow: '01 · THE STUDIO',
    title: 'Welcome to Dental Surgeons',
    lead: 'An operatory built for calm, unhurried clinical care — where every smile makeover, root canal, and surgical procedure follows transparent planning and meticulous execution.',
    cta: { label: 'Explore Patient Guide', href: '/patient-guide' },
    mainImage: {
      src: '/images/clinic-operatory.jpg',
      alt: 'Dental Surgeons operatory suite featuring treatment chair, monitor, and clinic branding',
    },
    sideImages: [
      {
        src: '/images/dr-aamir-procedure.jpg',
        alt: 'Dr. Aamir Rafiq performing precision dental care with protective visor and assistant',
      },
      {
        src: '/images/case-smile-1.jpg',
        alt: 'Before and after anterior smile restoration by Dr. Aamir Rafiq at Dental Surgeons',
      },
    ],
  },
  approach: {
    eyebrow: '02 · CLINICAL APPROACH',
    title: 'Three principles behind every case we treat.',
    cases: [
      {
        code: 'Case_01',
        title: 'Natural-first smile design',
        description:
          'Whether restoring a single chipped incisor or an entire arch, shade, translucency, and proportion are tailored to complement your natural facial structure.',
        image: '/images/case-smile-1.jpg',
        alt: 'Before and after anterior dental restoration showing natural tooth contour and brightness',
      },
      {
        code: 'Case_02',
        title: 'Function and longevity together',
        description:
          'Cosmetic outcomes never come at the expense of bite health. Complex wear, spacing, and enamel defects are rebuilt for stable occlusion and long-term comfort.',
        image: '/images/case-smile-2.jpg',
        alt: 'Full-arch clinical before and after rehabilitation by Dr. Aamir Rafiq',
      },
      {
        code: 'Case_03',
        title: 'Comfort & transparent planning',
        description:
          'Every patient receives clear photographic diagnostics, treatment options, and written timelines before any clinical step begins.',
        image: '/images/case-smile-3.jpg',
        alt: 'Before and after smile enhancement case completed at Dental Surgeons',
      },
    ] satisfies ApproachCase[],
  },
  founders: {
    eyebrow: '03 · LEAD CLINICIAN',
    title: 'Dr. Aamir Rafiq',
    subtitle: 'Founder & Lead Dental Surgeon',
    bio: [
      'At Dental Surgeons, Dr. Aamir Rafiq leads every cosmetic, restorative, and surgical treatment plan personally — combining conservative tooth-preserving techniques with modern restorative ceramics and composite artistry.',
      'From anxious first-time visitors to complex full-mouth rehabilitations, every appointment is structured around gentle handling, strict barrier sterilization, and honest clinical communication.',
    ],
    cta: { label: 'Book With Dr. Aamir Rafiq', href: '/contact-us' },
    badgeTop: 'Lead Surgeon',
    badgeBottom: 'Dr. Aamir Rafiq',
    primaryImage: {
      src: '/images/dr-aamir-procedure.jpg',
      alt: 'Dr. Aamir Rafiq performing a clinical procedure in the operatory',
    },
    secondaryImage: {
      src: '/images/clinic-operatory.jpg',
      alt: 'Dental Surgeons treatment room and digital equipment',
    },
  },
  services: {
    eyebrow: '04 · TREATMENTS',
    title: 'Comprehensive dental care under one roof.',
    items: [
      {
        number: '01',
        category: 'AESTHETICS',
        title: 'Cosmetic Dentistry',
        summary: 'Custom porcelain veneers, composite bonding, edge refinement, and whitening.',
        image: '/images/case-smile-1.jpg',
        alt: 'Anterior cosmetic smile transformation by Dr. Aamir Rafiq',
        href: '/services/cosmetic-dentistry',
      },
      {
        number: '02',
        category: 'RESTORATIVE',
        title: 'Full-Arch & Crown Rehab',
        summary: 'Zirconia and lithium disilicate restorations engineered for bite harmony.',
        image: '/images/case-smile-2.jpg',
        alt: 'Full-arch restorative dentistry before and after result',
        href: '/services/restorative',
      },
      {
        number: '03',
        category: 'AESTHETICS',
        title: 'Smile Makeovers',
        summary: 'Holistic multi-tooth transformations blending shade, symmetry, and gum line.',
        image: '/images/case-smile-3.jpg',
        alt: 'Smile makeover transformation at Dental Surgeons',
        href: '/services/smile-makeover',
      },
      {
        number: '04',
        category: 'DENTISTRY',
        title: 'Orthodontics & Aligners',
        summary: 'Discreet clear aligners and precision braces for balanced alignment.',
        image: '/images/aligners-care.jpg',
        alt: 'Clear orthodontic aligners on warm porcelain stone',
        href: '/services/orthodontics-aligners',
      },
      {
        number: '05',
        category: 'SURGERY',
        title: 'Implants & Prosthodontics',
        summary: 'Biocompatible titanium implants and lifelike fixed ceramic prosthetics.',
        image: '/images/implants-ceramic.jpg',
        alt: 'Precision ceramic dental crown and implant restoration model',
        href: '/services/implants-prosthodontics',
      },
      {
        number: '06',
        category: 'SURGERY',
        title: 'Oral & Maxillofacial Surgery',
        summary: 'Gentle wisdom tooth removal, surgical extractions, and socket preservation.',
        image: '/images/dr-aamir-procedure.jpg',
        alt: 'Dr. Aamir Rafiq performing oral surgical procedure',
        href: '/services/oral-surgery',
      },
      {
        number: '07',
        category: 'RESTORATIVE',
        title: 'Endodontic Root Canal',
        summary: 'Comfort-focused rotary root canal therapy to save natural teeth.',
        image: '/images/clinic-operatory.jpg',
        alt: 'Dental Surgeons sterile operatory unit for endodontic care',
        href: '/services/endodontics',
      },
      {
        number: '08',
        category: 'DENTISTRY',
        title: 'Pediatric & Preventive Care',
        summary: 'Calm checkups, ultrasonic scaling, sealants, and family hygiene plans.',
        image: '/images/studio-lounge.jpg',
        alt: 'Calm architectural dental clinic consultation space',
        href: '/services/pediatric-dentistry',
      },
    ] satisfies ServiceCardItem[],
  },
  doctors: {
    eyebrow: '05 · CLINICAL TEAM',
    title: 'Doctors on your case.',
    items: [
      {
        name: 'Dr. Aamir Rafiq',
        role: 'Founder & Lead Dental Surgeon',
        bio: 'Specializing in aesthetic smile rehabilitation, restorative prosthodontics, and surgical dentistry with a conservative, patient-first philosophy.',
        image: '/images/dr-aamir-procedure.jpg',
        alt: 'Dr. Aamir Rafiq performing precision treatment',
      },
      {
        name: 'Associate Endodontist',
        role: 'Root Canal & Micro-Restorative Slot',
        bio: 'Placeholder team card — share your associate clinician name, credentials, and portrait to replace this slot.',
        image: '/images/clinic-operatory.jpg',
        alt: 'Clinical operatory suite at Dental Surgeons',
        isPlaceholder: true,
      },
      {
        name: 'Orthodontics Specialist',
        role: 'Clear Aligners & Bite Alignment Slot',
        bio: 'Placeholder team card — share your orthodontist details and portrait to publish their profile here.',
        image: '/images/aligners-care.jpg',
        alt: 'Clear aligner therapy',
        isPlaceholder: true,
      },
      {
        name: 'Prosthodontics & Implant Lead',
        role: 'Implants & Ceramic Rehab Slot',
        bio: 'Placeholder team card — ready for your implant specialist bio and headshot.',
        image: '/images/implants-ceramic.jpg',
        alt: 'Ceramic prosthetic model',
        isPlaceholder: true,
      },
      {
        name: 'Pediatric & Hygiene Care',
        role: 'Family Dentistry Slot',
        bio: 'Placeholder team card — add your family dentistry specialist details anytime.',
        image: '/images/studio-lounge.jpg',
        alt: 'Calm consultation studio',
        isPlaceholder: true,
      },
    ] satisfies DoctorItem[],
  },
  technology: {
    eyebrow: '06 · INSTRUMENTATION',
    title: 'Precision, digitised.',
    items: [
      {
        title: 'Digital Intraoral Imaging',
        category: 'DIAGNOSTICS',
        description: 'High-definition chairside photography and visual walkthroughs so you see every detail clearly.',
        icon: 'camera',
        image: '/images/tech-scanner.jpg',
        alt: 'Digital intraoral scanner and chairside monitor',
      },
      {
        title: 'Low-Dose Digital Radiography',
        category: 'IMAGING',
        description: 'Instant sensor X-rays with minimal radiation exposure for accurate root and bone evaluation.',
        icon: 'xray',
        image: '/images/clinic-operatory.jpg',
        alt: 'Operatory digital imaging workstation',
      },
      {
        title: '3D Shade & Bite Mapping',
        category: 'PROSTHODONTICS',
        description: 'Precise occlusal and aesthetic mapping for natural veneers, crowns, and clear aligners.',
        icon: 'scan',
        image: '/images/case-smile-2.jpg',
        alt: 'Full-arch aesthetic and occlusal rehabilitation case',
      },
      {
        title: 'Autoclave Sterilization Suite',
        category: 'SAFETY',
        description: 'Pouched, vacuum-autoclaved instruments and strict single-use barrier protocols for every patient.',
        icon: 'shield',
        image: '/images/dr-aamir-procedure.jpg',
        alt: 'Sterile clinical PPE and protective visor workflow',
      },
      {
        title: 'Minimally Invasive Composites',
        category: 'BIOMIMETIC',
        description: 'Layered nano-hybrid composite artistry engineered to preserve healthy natural enamel.',
        icon: 'sparkles',
        image: '/images/case-smile-1.jpg',
        alt: 'Minimally invasive anterior restoration case',
      },
    ] satisfies TechItem[],
  },
  emergency: {
    eyebrow: '07 · URGENT CARE',
    title: "Dental emergency? We're on call.",
    subtitle:
      'Sudden toothache, trauma, or a fractured restoration should not wait days. Reach out directly for same-day triage and relief.',
    symptoms: [
      'Severe or throbbing toothache',
      'Knocked-out or loose tooth',
      'Broken, chipped, or cracked tooth',
      'Lost filling, crown, or veneer',
      'Facial or gum swelling / abscess',
      'Post-extraction pain or bleeding',
    ],
  },
};
