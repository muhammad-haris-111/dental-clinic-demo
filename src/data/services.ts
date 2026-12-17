export interface ProcedureItem {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface ComparisonRow {
  feature: string;
  ours: string;
  typical: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface ServiceDetail {
  slug: string;
  categoryLabel: string;
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  procedures: ProcedureItem[];
  articleTitle: string;
  articleSections: ArticleSection[];
  comparisonRows: ComparisonRow[];
  relatedSlugs: string[];
}

const defaultComparison: ComparisonRow[] = [
  {
    feature: 'Consultation & Planning',
    ours: 'Direct 1-on-1 evaluation with Dr. Aamir Rafiq using clinical photos & digital imaging',
    typical: 'Brief 5-minute chair check with limited visual explanation',
  },
  {
    feature: 'Tooth Preservation',
    ours: 'Conservative, biomimetic preparation focused on saving healthy enamel',
    typical: 'Aggressive tooth reduction where minimally invasive options exist',
  },
  {
    feature: 'Material Quality',
    ours: 'Certified multi-layer ceramics, nano-hybrid composites & sterile single-use barriers',
    typical: 'Single-shade bulk materials without layered translucency',
  },
  {
    feature: 'Pricing & Timelines',
    ours: 'Written breakdown and visit schedule approved before work starts',
    typical: 'Unclear estimates updated mid-treatment',
  },
  {
    feature: 'Post-Treatment Follow-up',
    ours: 'Bite verification, polish review & direct WhatsApp access for questions',
    typical: 'No structured follow-up unless symptoms return',
  },
];

export const servicesData: Record<string, ServiceDetail> = {
  'cosmetic-dentistry': {
    slug: 'cosmetic-dentistry',
    categoryLabel: 'Cosmetic Dentistry',
    eyebrow: 'AESTHETIC & BIOMIMETIC DENTISTRY',
    headlineStart: 'Your smile, ',
    headlineAccent: 'reimagined.',
    lead: 'Porcelain veneers, layered composite bonding, and conservative smile design crafted to match your facial proportions and natural enamel.',
    heroImage: '/images/case-smile-1.jpg',
    heroAlt: 'Before and after cosmetic dental restoration by Dr. Aamir Rafiq',
    procedures: [
      {
        number: '01',
        title: 'Porcelain Veneers',
        duration: '2–3 Visits',
        description: 'Ultra-thin ceramic shells matched for lifelike translucency, edge texture, and lasting stain resistance.',
      },
      {
        number: '02',
        title: 'Composite Edge Bonding',
        duration: '1 Visit',
        description: 'Additive, zero-drill or minimal-prep artistry to close gaps, repair chips, and balance symmetry.',
      },
      {
        number: '03',
        title: 'Digital Smile Planning',
        duration: '45 Mins',
        description: 'Photographic facial analysis and mock-up preview so you approve shape and proportion beforehand.',
      },
      {
        number: '04',
        title: 'In-Clinic Whitening',
        duration: '60 Mins',
        description: 'Desensitizing clinical brightening protocol that lifts deep stains safely without enamel dehydration.',
      },
      {
        number: '05',
        title: 'Diastema Closure',
        duration: '1–2 Visits',
        description: 'Natural midline gap closure keeping clean emergence profiles and healthy gum margins.',
      },
      {
        number: '06',
        title: 'Enamel Microabrasion',
        duration: '45 Mins',
        description: 'Targeted removal of white-spot or fluorosis surface discolorations while preserving tooth structure.',
      },
      {
        number: '07',
        title: 'Gum Contouring',
        duration: '1 Visit',
        description: 'Gentle gingival sculpting to balance uneven gum heights and reveal harmonious tooth proportions.',
      },
      {
        number: '08',
        title: 'Old Filling Replacement',
        duration: '1 Visit',
        description: 'Replacing stained or leaking front-tooth fillings with seamless color-blended restorations.',
      },
    ],
    articleTitle: 'How Dr. Aamir Rafiq approaches natural cosmetic dentistry',
    articleSections: [
      {
        id: 'philosophy',
        heading: 'Natural translucency over artificial white',
        paragraphs: [
          'Great cosmetic dentistry should never look opaque or bulky. Natural teeth graduate in brightness from the gumline to the incisal edge, with subtle surface texture that catches light authentically.',
          'At Dental Surgeons, every anterior case begins with high-resolution studio photography and a careful study of lip dynamics, phonetics, and your existing tooth shade.',
        ],
      },
      {
        id: 'conservative',
        heading: 'Minimally invasive preparation',
        paragraphs: [
          'Whenever possible, we favor additive composite bonding or ultra-conservative enamel-only veneer preparations over aggressive crown work. Preserving natural dentin keeps teeth strong for decades.',
        ],
      },
      {
        id: 'maintenance',
        heading: 'Aftercare & longevity',
        paragraphs: [
          'Following final polishing and bite equilibration, patients receive tailored hygiene guidance and nightguard recommendations where bruxism is present so results stay crisp.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['smile-makeover', 'restorative', 'orthodontics-aligners'],
  },
  restorative: {
    slug: 'restorative',
    categoryLabel: 'Restorative & Root Canal',
    eyebrow: 'STRUCTURAL & FUNCTIONAL REHAB',
    headlineStart: 'Strength restored, ',
    headlineAccent: 'comfortably.',
    lead: 'From single-tooth ceramic crowns to full-arch functional rehabilitation, built for balanced bite forces and natural aesthetics.',
    heroImage: '/images/case-smile-2.jpg',
    heroAlt: 'Full-arch clinical dental restoration before and after by Dr. Aamir Rafiq',
    procedures: [
      { number: '01', title: 'Full-Arch Rehabilitation', duration: 'Custom Plan', description: 'Comprehensive restoration of worn, fractured, or missing teeth to rebuild vertical bite height.' },
      { number: '02', title: 'E-Max & Zirconia Crowns', duration: '2 Visits', description: 'Metal-free monolithic and layered ceramic crowns engineered for natural margins.' },
      { number: '03', title: 'Fixed Dental Bridges', duration: '2 Visits', description: 'Precision bridges restoring missing teeth with balanced occlusal contacts.' },
      { number: '04', title: 'Ceramic Onlays & Inlays', duration: '2 Visits', description: 'Conservative tooth-preserving alternatives to full crowns for fractured molars.' },
      { number: '05', title: 'Root Canal & Core Buildup', duration: '1–2 Visits', description: 'Complete disinfection and structural reinforcement of compromised teeth.' },
      { number: '06', title: 'Occlusal Equilibration', duration: '1 Visit', description: 'Careful bite adjustment to relieve jaw strain and prevent restoration chipping.' },
      { number: '07', title: 'Tooth-Coloured Restorations', duration: '45 Mins', description: 'Biomimetic composite fillings bonded cleanly to eliminate sensitivity.' },
      { number: '08', title: 'Nightguards & Splints', duration: '2 Visits', description: 'Custom occlusal guards protecting ceramics and natural enamel from night grinding.' },
    ],
    articleTitle: 'Rebuilding worn or compromised smiles without guesswork',
    articleSections: [
      {
        id: 'diagnosis',
        heading: 'Diagnosing the cause of tooth wear',
        paragraphs: [
          'Chipping, sensitivity, and uneven front edges are often signs of deeper bite imbalance or acid erosion. Restoring teeth without addressing the bite invites repeat fractures.',
        ],
      },
      {
        id: 'rehab',
        heading: 'Staged full-mouth rehabilitation',
        paragraphs: [
          'For complex multi-tooth cases, Dr. Aamir Rafiq stages treatment systematically — stabilizing gum health and endodontic integrity first, then prototyping bite comfort before final ceramics.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['cosmetic-dentistry', 'endodontics', 'implants-prosthodontics'],
  },
  'smile-makeover': {
    slug: 'smile-makeover',
    categoryLabel: 'Smile Makeovers',
    eyebrow: 'COMPREHENSIVE AESTHETIC REHAB',
    headlineStart: 'Cohesive artistry, ',
    headlineAccent: 'built for your face.',
    lead: 'Multi-tooth aesthetic transformations combining gum harmony, proportion correction, and custom shade design.',
    heroImage: '/images/case-smile-3.jpg',
    heroAlt: 'Smile makeover transformation by Dr. Aamir Rafiq',
    procedures: [
      { number: '01', title: 'Facial Proportion Analysis', duration: '45 Mins', description: 'Mapping midline, smile arc, and lip support before touching a single tooth.' },
      { number: '02', title: 'Trial Smile Mock-Up', duration: '1 Visit', description: 'Test-drive your proposed tooth shapes directly in your mouth before final fabrication.' },
      { number: '03', title: 'Multi-Unit Veneers', duration: '2–3 Visits', description: 'Coordinated upper and lower arch ceramics for effortless shade harmony.' },
      { number: '04', title: 'Composite Smile Sculpting', duration: '1–2 Visits', description: 'Same-week direct artistry for patients seeking reversible or conservative enhancement.' },
      { number: '05', title: 'Gingival Symmetry', duration: '1 Visit', description: 'Refining uneven gum framing so left and right teeth mirror naturally.' },
      { number: '06', title: 'Arch Expansion Alignment', duration: 'Custom', description: 'Pre-restorative alignment where needed to avoid over-preparing rotated teeth.' },
      { number: '07', title: 'Shade & Surface Polish', duration: '1 Visit', description: 'Multi-step diamond polishing for enamel-like luster and plaque resistance.' },
      { number: '08', title: 'Long-Term Retention', duration: 'Ongoing', description: 'Protective retainers and hygiene checkups to preserve your smile year after year.' },
    ],
    articleTitle: 'Designing a smile makeover that still looks like you',
    articleSections: [
      {
        id: 'mockups',
        heading: 'See the preview before committing',
        paragraphs: [
          'Anxiety around cosmetic dental work usually comes from not knowing how the final smile will look. A chairside mock-up lets you evaluate tooth length, brightness, and speech comfort early.',
        ],
      },
      {
        id: 'harmony',
        heading: 'Balancing upper and lower arches',
        paragraphs: [
          'Even when focusing on upper front teeth, lower alignment and brightening are reviewed together so your smile reads naturally from every angle.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['cosmetic-dentistry', 'orthodontics-aligners', 'restorative'],
  },
  'orthodontics-aligners': {
    slug: 'orthodontics-aligners',
    categoryLabel: 'Orthodontics & Aligners',
    eyebrow: 'ALIGNMENT & BITE CORRECTION',
    headlineStart: 'Aligned quietly, ',
    headlineAccent: 'planned digitally.',
    lead: 'Clear aligners and modern braces tailored for crowding, spacing, and bite correction at any age.',
    heroImage: '/images/aligners-care.jpg',
    heroAlt: 'Clear orthodontic aligners on warm porcelain stone',
    procedures: [
      { number: '01', title: 'Clear Aligner Therapy', duration: '6–18 Mos', description: 'Removable, nearly invisible trays engineered for predictable tooth movement.' },
      { number: '02', title: 'Ceramic Self-Ligating Braces', duration: '12–20 Mos', description: 'Low-profile tooth-coloured brackets for complex orthodontic movements.' },
      { number: '03', title: 'Pre-Veneer Alignment', duration: '3–6 Mos', description: 'Short alignment phase so cosmetic veneers require minimal or zero drilling.' },
      { number: '04', title: 'Crowding & Rotation Fix', duration: 'Custom', description: 'Gentle arch development without unnecessary extractions wherever possible.' },
      { number: '05', title: 'Overbite & Crossbite Correction', duration: 'Custom', description: 'Functional jaw and dental relationship alignment for healthier TMJ comfort.' },
      { number: '06', title: 'Fixed Lingual Retainers', duration: '30 Mins', description: 'Hidden behind-the-tooth stabilization wires to prevent relapse.' },
      { number: '07', title: 'Clear Nighttime Retainers', duration: '1 Visit', description: 'Precision-fit retainers keeping your aligned smile locked in place.' },
      { number: '08', title: 'Teen & Adult Consultations', duration: '45 Mins', description: 'Comprehensive orthodontic assessment with transparent timeline options.' },
    ],
    articleTitle: 'Clear aligners vs fixed braces: choosing the right path',
    articleSections: [
      {
        id: 'choosing',
        heading: 'Matching the appliance to the movement',
        paragraphs: [
          'Clear aligners excel for mild-to-moderate crowding, spacing, and adult relapse cases while making brushing and eating effortless. Fixed ceramic brackets remain unmatched for severe rotations or vertical bite corrections.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['cosmetic-dentistry', 'smile-makeover', 'pediatric-dentistry'],
  },
  'implants-prosthodontics': {
    slug: 'implants-prosthodontics',
    categoryLabel: 'Implants & Prosthodontics',
    eyebrow: 'PERMANENT TOOTH REPLACEMENT',
    headlineStart: 'Fixed teeth that ',
    headlineAccent: 'feel like your own.',
    lead: 'Biocompatible titanium implants and precision-milled ceramic prosthetics restoring confidence in chewing and smiling.',
    heroImage: '/images/implants-ceramic.jpg',
    heroAlt: 'Ceramic dental crown and implant restoration model',
    procedures: [
      { number: '01', title: 'Single-Tooth Dental Implants', duration: 'Staged', description: 'Independent root replacement that preserves neighboring healthy teeth.' },
      { number: '02', title: 'Implant-Supported Bridges', duration: 'Staged', description: 'Fixed multi-tooth spans eliminating loose partial dentures.' },
      { number: '03', title: 'Immediate Provisional Crowns', duration: 'Case Dependent', description: 'Aesthetic temporary teeth in the smile zone while healing progresses.' },
      { number: '04', title: 'Custom Titanium & Zirconia Abutments', duration: '2 Visits', description: 'Precision emergence contours supporting healthy pink gum tissue.' },
      { number: '05', title: 'Bone Grafting & Sinus Support', duration: '1 Visit', description: 'Rebuilding lost jaw volume for stable long-term implant anchorage.' },
      { number: '06', title: 'Overdenture Stabilization', duration: 'Staged', description: 'Locator-retained prosthetics that snap securely without adhesive pastes.' },
      { number: '07', title: 'Prosthetic Maintenance', duration: '45 Mins', description: 'Annual torque checks, hygiene cleaning, and bite calibration.' },
      { number: '08', title: '3D Diagnostic Planning', duration: '45 Mins', description: 'Safe surgical positioning respecting nerves, sinuses, and ideal crown angles.' },
    ],
    articleTitle: 'What makes an implant restoration indistinguishable from a natural tooth',
    articleSections: [
      {
        id: 'emergence',
        heading: 'Crown-down surgical planning',
        paragraphs: [
          'Successful implants start with the final tooth position in mind. By planning angulation and gum emergence before placement, the finished ceramic crown cleans easily and looks seamless.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['oral-surgery', 'restorative', 'cosmetic-dentistry'],
  },
  'oral-surgery': {
    slug: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    eyebrow: 'GENTLE SURGICAL CARE',
    headlineStart: 'Surgical precision, ',
    headlineAccent: 'minimal downtime.',
    lead: 'Atraumatic extractions, impacted wisdom tooth surgery, and pre-implant site preparation under calm, sterile protocols.',
    heroImage: '/images/dr-aamir-procedure.jpg',
    heroAlt: 'Dr. Aamir Rafiq performing sterile dental surgical procedure',
    procedures: [
      { number: '01', title: 'Impacted Wisdom Tooth Surgery', duration: '45–60 Mins', description: 'Sectioned, low-trauma removal protecting adjacent nerves and bone.' },
      { number: '02', title: 'Atraumatic Simple Extractions', duration: '30 Mins', description: 'Preserving surrounding socket walls for cleaner, faster healing.' },
      { number: '03', title: 'Socket Preservation Grafting', duration: '45 Mins', description: 'Immediate bone preservation following extraction for future implants.' },
      { number: '04', title: 'Frenectomy & Soft-Tissue Release', duration: '30 Mins', description: 'Gentle release of restrictive tissue affecting gaps or hygiene.' },
      { number: '05', title: 'Abscess & Infection Drainage', duration: 'Urgent', description: 'Prompt relief of acute dental swelling with targeted stabilization.' },
      { number: '06', title: 'Biopsy & Lesion Evaluation', duration: '30 Mins', description: 'Careful clinical assessment and diagnostic sampling of oral soft-tissue changes.' },
      { number: '07', title: 'Crown Lengthening', duration: '45 Mins', description: 'Exposing sound tooth structure beneath deep fractures for durable crowns.' },
      { number: '08', title: 'Post-Op Recovery Support', duration: 'Included', description: 'Written healing instructions and direct surgeon follow-up.' },
    ],
    articleTitle: 'How atraumatic technique speeds up surgical healing',
    articleSections: [
      {
        id: 'healing',
        heading: 'Preserving bone and minimizing swelling',
        paragraphs: [
          'Careful sectioning rather than excessive force protects both surrounding bone and soft tissue, reducing post-operative discomfort and accelerating recovery.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['implants-prosthodontics', 'endodontics', 'restorative'],
  },
  endodontics: {
    slug: 'endodontics',
    categoryLabel: 'Endodontic Treatment',
    eyebrow: 'ROOT CANAL & PAIN RELIEF',
    headlineStart: 'Save the tooth, ',
    headlineAccent: 'end the ache.',
    lead: 'Profound local anesthesia, rotary instrumentation, and rubber-dam isolation for calm, predictable root canal care.',
    heroImage: '/images/clinic-operatory.jpg',
    heroAlt: 'Dental Surgeons clinical room equipped for endodontic care',
    procedures: [
      { number: '01', title: 'Single-Visit Root Canal', duration: '60–90 Mins', description: 'Complete cleaning, shaping, and 3D obturation in one calm session where indicated.' },
      { number: '02', title: 'Molar Endodontics', duration: '75–90 Mins', description: 'Thorough localization of complex curved canals using apex locators.' },
      { number: '03', title: 'Endodontic Retreatment', duration: '2 Visits', description: 'Resolving persistent infection in previously treated teeth.' },
      { number: '04', title: 'Emergency Pulp Relief', duration: '30 Mins', description: 'Rapid pain resolution for acute pulpitis or night-time toothache.' },
      { number: '05', title: 'Fiber Post & Core Buildup', duration: '45 Mins', description: 'Internal structural reinforcement prior to protective crown placement.' },
      { number: '06', title: 'Cracked Tooth Stabilization', duration: '45 Mins', description: 'Diagnosing hairline fractures early to prevent vertical root splits.' },
      { number: '07', title: 'Vital Pulp Therapy', duration: '45 Mins', description: 'Bioceramic pulp capping to maintain tooth vitality in deep cavities.' },
      { number: '08', title: 'Internal Tooth Bleaching', duration: '2 Visits', description: 'Brightening darkened non-vital front teeth from the inside out.' },
    ],
    articleTitle: 'Why modern root canal care feels like a routine filling',
    articleSections: [
      {
        id: 'comfort',
        heading: 'Anesthesia, isolation, and thorough disinfection',
        paragraphs: [
          'Pain during root canal treatment is preventable with proper buffering, profound nerve blocks, and calm pacing. Combined with rubber-dam isolation and precision apex measurement, teeth heal predictably.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['restorative', 'oral-surgery', 'cosmetic-dentistry'],
  },
  'pediatric-dentistry': {
    slug: 'pediatric-dentistry',
    categoryLabel: 'Pediatric & Family Care',
    eyebrow: 'KIDS & PREVENTIVE DENTISTRY',
    headlineStart: 'Fear-free habits, ',
    headlineAccent: 'started early.',
    lead: 'Warm, patient-paced checkups, painless sealants, and gentle preventive hygiene for children and families.',
    heroImage: '/images/studio-lounge.jpg',
    heroAlt: 'Warm calm dental clinic environment suitable for families',
    procedures: [
      { number: '01', title: 'First Dental Checkup', duration: '30 Mins', description: 'Tell-show-do introduction helping young children feel safe in the chair.' },
      { number: '02', title: 'Pit & Fissure Sealants', duration: '30 Mins', description: 'Protective coatings shielding deep molar grooves from decay.' },
      { number: '03', title: 'Fluoride Varnish Shield', duration: '15 Mins', description: 'Remineralizing early enamel spots painlessly in seconds.' },
      { number: '04', title: 'Gentle Kids Fillings', duration: '30 Mins', description: 'Conservative tooth-coloured restorations with child-friendly pacing.' },
      { number: '05', title: 'Space Maintainers', duration: '2 Visits', description: 'Guiding permanent teeth into proper position after early baby tooth loss.' },
      { number: '06', title: 'Ultrasonic Family Cleaning', duration: '45 Mins', description: 'Warm-water scaling and stain polishing for teens and adults.' },
      { number: '07', title: 'Sports Mouthguards', duration: '2 Visits', description: 'Custom shock-absorbing guards for active kids and athletes.' },
      { number: '08', title: 'Habit & Growth Monitoring', duration: '30 Mins', description: 'Early screening for crowding, thumb-sucking, or airway patterns.' },
    ],
    articleTitle: 'Building positive dental confidence for children',
    articleSections: [
      {
        id: 'pacing',
        heading: 'Never rushing a young patient',
        paragraphs: [
          'Fear of the dentist is almost always learned from rushed or uncomfortable early visits. By explaining every instrument calmly and moving at the child’s pace, checkups become routine and stress-free.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['preventive-hygiene', 'orthodontics-aligners', 'cosmetic-dentistry'],
  },
  'preventive-hygiene': {
    slug: 'preventive-hygiene',
    categoryLabel: 'Preventive & Hygiene',
    eyebrow: 'GUM HEALTH & MAINTENANCE',
    headlineStart: 'Quiet maintenance, ',
    headlineAccent: 'lifelong teeth.',
    lead: 'Ultrasonic biofilm removal, stain polishing, and periodontal checkups designed to prevent major dental work before it starts.',
    heroImage: '/images/tech-scanner.jpg',
    heroAlt: 'Modern diagnostic and hygiene clinic technology',
    procedures: [
      { number: '01', title: 'Ultrasonic Scaling & Polish', duration: '45 Mins', description: 'Gentle tartar and extrinsic stain removal around teeth and gum margins.' },
      { number: '02', title: 'Periodontal Pocket Charting', duration: '30 Mins', description: 'Baseline gum measurements to catch silent inflammation early.' },
      { number: '03', title: 'Deep Gum Therapy (SRP)', duration: '1–2 Visits', description: 'Targeted root surface smoothing to resolve bleeding gums and bone loss.' },
      { number: '04', title: 'Sensitivity Desensitizing', duration: '20 Mins', description: 'Sealing exposed root dentin for immediate relief from cold triggers.' },
      { number: '05', title: 'Veneer & Implant Hygiene', duration: '45 Mins', description: 'Non-scratching ceramic and titanium-safe instrumentation.' },
      { number: '06', title: 'Breath & Biofilm Care', duration: '30 Mins', description: 'Identifying and resolving bacterial causes of chronic halitosis.' },
      { number: '07', title: 'Oral Cancer Screening', duration: 'Included', description: 'Routine visual soft-tissue check at every 6-month recall visit.' },
      { number: '08', title: 'Tailored Home Routine', duration: 'Included', description: 'Practical brush, interdental, and paste guidance matched to your mouth.' },
    ],
    articleTitle: 'Why preventive recalls protect cosmetic investments',
    articleSections: [
      {
        id: 'recall',
        heading: 'Every 6 months keeps small issues small',
        paragraphs: [
          'Natural teeth, veneers, crowns, and dental implants all depend on healthy surrounding gums. Regular ultrasonic maintenance protects margins and catches early wear before sensitivity starts.',
        ],
      },
    ],
    comparisonRows: defaultComparison,
    relatedSlugs: ['pediatric-dentistry', 'cosmetic-dentistry', 'restorative'],
  },
};

export const allServicesList = Object.values(servicesData);
