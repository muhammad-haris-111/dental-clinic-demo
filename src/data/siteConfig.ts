export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavCategory {
  label: string;
  href: string;
  description: string;
  subItems: NavSubItem[];
}

export interface SearchEntry {
  title: string;
  category: string;
  href: string;
  keywords: string;
}

export const siteConfig = {
  brandName: 'Dental Surgeons',
  brandTagline: 'Clinical & Cosmetic Dentistry by Dr. Aamir Rafiq',
  leadDoctor: 'Dr. Aamir Rafiq',
  locationEyebrow: 'DR. AAMIR RAFIQ · CLINICAL & COSMETIC STUDIO',
  address: 'Clinic Address Placeholder — Update Your Street & City',
  cityShort: 'Your City',
  phoneDisplay: '+92 300 0000000',
  phoneHref: 'tel:+923000000000',
  whatsappNumber: '923000000000',
  whatsappHref: 'https://wa.me/923000000000',
  email: 'appointments@dentalsurgeons.example',
  hoursPrimary: 'Mon – Sat · 11:00 AM – 9:00 PM',
  hoursSecondary: 'Sunday · By Emergency Appointment',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=74.34%2C31.45%2C74.40%2C31.50&layer=mapnik',
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    whatsapp: 'https://wa.me/923000000000',
  },
  dentalCareMenu: [
    {
      label: 'Cosmetic Dentistry',
      href: '/services/cosmetic-dentistry',
      description: 'Veneers, composite bonding, whitening & smile design',
      subItems: [
        { label: 'Porcelain Veneers', href: '/services/cosmetic-dentistry#procedures' },
        { label: 'Composite Bonding', href: '/services/cosmetic-dentistry#procedures' },
        { label: 'Teeth Whitening', href: '/services/cosmetic-dentistry#procedures' },
        { label: 'Digital Smile Design', href: '/services/cosmetic-dentistry#procedures' },
      ],
    },
    {
      label: 'Restorative & Root Canal',
      href: '/services/restorative',
      description: 'Microscopic endodontics, ceramic crowns & structural repair',
      subItems: [
        { label: 'Root Canal Therapy', href: '/services/restorative#procedures' },
        { label: 'Zirconia & E-Max Crowns', href: '/services/restorative#procedures' },
        { label: 'Tooth-Coloured Fillings', href: '/services/restorative#procedures' },
        { label: 'Full-Arch Rehabilitation', href: '/services/restorative#procedures' },
      ],
    },
    {
      label: 'Orthodontics & Aligners',
      href: '/services/orthodontics-aligners',
      description: 'Clear aligners, discreet brackets & bite alignment',
      subItems: [
        { label: 'Clear Aligners', href: '/services/orthodontics-aligners#procedures' },
        { label: 'Ceramic & Metal Braces', href: '/services/orthodontics-aligners#procedures' },
        { label: 'Retainer Care', href: '/services/orthodontics-aligners#procedures' },
      ],
    },
    {
      label: 'Implants & Prosthodontics',
      href: '/services/implants-prosthodontics',
      description: 'Single-tooth implants, bridges & implant-supported arches',
      subItems: [
        { label: 'Dental Implants', href: '/services/implants-prosthodontics#procedures' },
        { label: 'Implant Bridges', href: '/services/implants-prosthodontics#procedures' },
        { label: 'Custom Dentures', href: '/services/implants-prosthodontics#procedures' },
      ],
    },
    {
      label: 'Oral & Maxillofacial Surgery',
      href: '/services/oral-surgery',
      description: 'Impacted wisdom teeth & gentle surgical extractions',
      subItems: [
        { label: 'Wisdom Tooth Removal', href: '/services/oral-surgery#procedures' },
        { label: 'Atraumatic Extractions', href: '/services/oral-surgery#procedures' },
        { label: 'Bone Grafting', href: '/services/oral-surgery#procedures' },
      ],
    },
    {
      label: 'Endodontic Treatment',
      href: '/services/endodontics',
      description: 'Pain-free root canal treatment & retreatment',
      subItems: [
        { label: 'Single-Visit Endodontics', href: '/services/endodontics#procedures' },
        { label: 'Endodontic Retreatment', href: '/services/endodontics#procedures' },
      ],
    },
    {
      label: 'Pediatric & Family Care',
      href: '/services/pediatric-dentistry',
      description: 'Calm preventive visits for children & families',
      subItems: [
        { label: 'First Checkups & Sealants', href: '/services/pediatric-dentistry#procedures' },
        { label: 'Fluoride Protection', href: '/services/pediatric-dentistry#procedures' },
      ],
    },
    {
      label: 'Preventive & Hygiene',
      href: '/services/preventive-hygiene',
      description: 'Ultrasonic scaling, airflow polishing & gum therapy',
      subItems: [
        { label: 'Scaling & Polishing', href: '/services/preventive-hygiene#procedures' },
        { label: 'Periodontal Maintenance', href: '/services/preventive-hygiene#procedures' },
      ],
    },
  ] satisfies NavCategory[],
  smileCasesMenu: [
    {
      label: 'Smile Makeovers',
      href: '/services/smile-makeover',
      description: 'Complete anterior aesthetics tailored to facial harmony',
      subItems: [
        { label: 'Case Gallery', href: '/patient-guide#gallery' },
        { label: 'Before & After Cases', href: '/#approach' },
      ],
    },
    {
      label: 'Full-Mouth Rehabilitation',
      href: '/services/restorative',
      description: 'Function-first bite & aesthetic restoration',
      subItems: [
        { label: 'Clinical Protocol', href: '/services/restorative#article' },
        { label: 'Book Assessment', href: '/contact-us' },
      ],
    },
    {
      label: 'Composite Artistry',
      href: '/services/cosmetic-dentistry',
      description: 'Minimally invasive same-day edge & gap refinement',
      subItems: [
        { label: 'Veneers vs Bonding', href: '/services/cosmetic-dentistry#compare' },
      ],
    },
    {
      label: 'Patient Preparation',
      href: '/patient-guide',
      description: 'Everything to expect before your appointment',
      subItems: [
        { label: 'Your Visit Mapped Out', href: '/patient-guide#how-it-works' },
        { label: 'Common Questions', href: '/patient-guide#faq' },
      ],
    },
  ] satisfies NavCategory[],
  footerQuickLinks: [
    { label: 'Our Approach', href: '/#approach' },
    { label: 'How It Works', href: '/patient-guide#how-it-works' },
    { label: 'Our Surgeons', href: '/#doctors' },
    { label: 'Technology', href: '/#technology' },
    { label: 'Smile Gallery', href: '/patient-guide#gallery' },
    { label: 'FAQ', href: '/patient-guide#faq' },
    { label: 'Patient Reviews', href: '/patient-guide#reviews' },
  ],
  footerServices: [
    { label: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
    { label: 'Orthodontics & Aligners', href: '/services/orthodontics-aligners' },
    { label: 'Root Canal & Restorative', href: '/services/restorative' },
    { label: 'Implants & Prosthodontics', href: '/services/implants-prosthodontics' },
    { label: 'Oral Surgery', href: '/services/oral-surgery' },
    { label: 'Emergency Care', href: '/#emergency' },
  ],
};
