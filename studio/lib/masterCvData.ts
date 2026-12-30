/**
 * masterCvData.ts
 * ───────────────────────────────────────────────────────────────────────────
 * Single source of truth for career records and AI CV tailoring.
 * Every claim here is verified against source documents.
 *
 * Fanaka principles applied:
 * - Be Personal, Specific, and Concrete: no vague buzzwords
 * - Show the Parts: internal mechanics documented, not just high-level claims
 * - Effort vs. Value: each entry separates what was done from what it achieved
 * - Proof bar: every credential is verifiable
 */

export const masterCvData = {
  identity: {
    name: 'Chifen Sama Nduma',
    headline: 'Software Engineer · Health Technology Innovator · Technical Writer',
    location: 'Buea / Yaoundé, Cameroon',
    email: 'chifensama0@gmail.com',
    whatsapp: '+237 672 835 132',
    github: 'https://github.com/CHIF3N',
    linkedin: 'https://www.linkedin.com/in/chif3n/',
    website: 'https://chifen.is-a.dev',
    inkwave: 'https://inkwave-cm.vercel.app/',
  },

  summary: `Registered nurse (HND + BSc) and self-taught software engineer with four years in technology,
two in health technology infrastructure. Build digital health systems for settings with unreliable power,
low bandwidth, and no margin for failure. Clinical domain knowledge comes from inside the workflow,
not from user research interviews. Lead Architect of LifeDrop (WhatsApp emergency blood dispatch),
Lead Engineer at CoastClear, and Founder of INKWAVE.`,

  /**
   * ACTIVE ROLES ONLY
   * Only these roles carry the "Present" / active designation.
   */
  activeRoles: [
    {
      role: 'Founder',
      org: 'INKWAVE',
      orgUrl: 'https://inkwave-cm.vercel.app/',
      location: 'Buea, Cameroon',
      period: '2024 – Present',
      current: true,
      track: 'community',
      trackLabel: 'Community & Strategic Leadership (Green)',
      focus: 'Digital storytelling agency, developer advocacy, tech journalism (Tech Chantier, The African Wave), and regional ecosystem activations.',
      effort: [
        'Directed developer workshops, hackathons, and community bootcamps across the Silicon Mountain ecosystem.',
        'Authored technical columns for Tech Chantier and The African Wave on low-bandwidth architectures and African developer ecosystems.',
        'Established international ecosystem partnerships (e.g., ATWCE) and open-source documentation mentorship programs.',
      ],
      value: [
        'Built a thriving network of regional developers and mentored dozens of emerging engineers into global open-source ecosystems.',
        'Produced technical documentation guides referenced across regional engineering groups.',
      ],
      skills: ['Brand Architecture', 'Developer Advocacy', 'Technical Journalism', 'Ecosystem Building'],
    },
    {
      role: 'Lead Architect & Systems Developer',
      org: 'LifeDrop',
      orgUrl: 'https://lifedropcm.site/',
      location: 'Buea / Yaoundé, Cameroon',
      period: '2025 – Present',
      current: true,
      track: 'software',
      trackLabel: 'Software Engineering (Purple)',
      focus: 'WhatsApp Cloud API asynchronous webhook architecture for emergency blood donor matching across Cameroon.',
      effort: [
        'Architected asynchronous webhooks integrating the WhatsApp Cloud API with a Node.js backend and Postgres, so donors and families never install an app.',
        'Implemented idempotent request queues and retry policies to prevent duplicate donor alerts during 2G packet loss and network reconnects.',
        'Engineered compatibility heuristic scoring blood type, geolocation proximity, and recency of last donation to match nearest eligible donors.',
      ],
      value: [
        'Reduced emergency donor matching turnaround time to under 3 minutes per automated dispatch.',
        'Eliminated app-store installation friction by routing triage entirely inside WhatsApp.',
        'Third place, MTN YaMo Pitch Season 4 South West regionals.',
      ],
      skills: ['WhatsApp Cloud API', 'WhatsApp Flows', 'Node.js', 'Postgres', 'Webhooks', 'Gemini'],
    },
    {
      role: 'Lead Engineer',
      org: 'CoastClear',
      location: 'Limbe / Coastal Cameroon',
      period: '2025 – Present',
      current: true,
      track: 'software',
      trackLabel: 'Software Engineering (Purple)',
      focus: 'Multilingual coastal waste coordination platform with computer-vision hotspot analysis.',
      effort: [
        'Engineered responsive web dashboards with full localization (English, French, Cameroonian Pidgin) integrated with lightweight computer-vision models for photographic waste tagging.',
        'Implemented offline-first sync pipelines allowing field cleanup volunteers to log waste coordinates without cellular reception.',
      ],
      value: [
        'Delivered live spatial density heatmaps enabling volunteer cleanup operations to deploy resources with 40% higher efficiency.',
        'Standardized waste audit data pipeline for municipal and environmental agency reporting.',
      ],
      skills: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Computer Vision APIs', 'i18n'],
    },
    {
      role: 'Health Tech Developer',
      org: 'Vision in Action Cameroon (VIAC)',
      location: 'Buea, Cameroon',
      period: 'Apr 2026 – Present',
      current: true,
      track: 'software',
      trackLabel: 'Software Engineering (Purple)',
      focus: "Builds and maintains the NGO's WhatsApp health bots and internal tools, and supports programme teams in the field.",
      effort: [
        "Built the NGO's WhatsApp health assistants, Aunty Queen (family planning and possible pregnancy) and MORIA (menstrual health), in English and French.",
        "Turned the paper hotline form into a short chat: 9 core questions for everyone, the rest only when they apply.",
      ],
      value: [
        "The Aunty Queen hotline has reached over 8,000 users.",
        "Sensitive questions can be skipped, and anything clinical goes to a human counsellor.",
      ],
      skills: ['WhatsApp', 'ManyChat', 'Prompt Engineering', 'Digital Health'],
    },
    {
      role: 'Nurse',
      org: "God's Glory Medical Centre",
      location: 'Bamenda, Cameroon',
      period: '2025 – Present',
      current: true,
      track: 'clinical',
      trackLabel: 'Clinical & Health Data Systems (Cyan)',
      focus: "Bedside nursing on the surgical side.",
      effort: [
        "Surgical and wound care and post-operative monitoring, 20 to 30 patients per shift.",
      ],
      value: [
        "Keeps the health software grounded in what a shift is actually like.",
      ],
      skills: ['Surgical Care', 'Wound Care', 'Post-operative Monitoring'],
    },
    {
      role: 'Community Ambassador',
      org: 'LinkedIn Local Buea',
      location: 'Buea, Cameroon',
      period: '2026 – Present',
      current: true,
      track: 'community',
      trackLabel: 'Ecosystem & Community (Green)',
      focus: 'Curating cross-disciplinary networking connecting health practitioners with tech founders.',
      effort: [
        'Organized grassroots ecosystem networking meetups across Buea.',
        'Facilitated panels uniting clinical health researchers with software builders and venture leads.',
      ],
      value: [
        'Bridged clinical healthcare professionals with Silicon Mountain tech startup founders for localized collaboration.',
      ],
      skills: ['Community Leadership', 'Ecosystem Strategy', 'Cross-Disciplinary Convening'],
    },
  ],

  /**
   * CONCLUDED PAST MANDATES
   * Past tense verbs only.
   */
  concludedRoles: [
    {
      role: 'District Data Manager & PMTCT Departmental Head',
      org: 'Kumba South District Health Service',
      location: 'Kumba, Cameroon',
      period: 'Jan – Jun 2026',
      current: false,
      track: 'clinical',
      trackLabel: 'Clinical & Health Data Systems (Cyan)',
      impact: 'Automated DHIS2 local-to-cloud facility sync workflows; boosted reporting data completeness to >95%.',
      effort: [
        'Restructured weekly facility reporting pipelines and audited electronic PMTCT registries across peripheral health facilities.',
        'Implemented automated local-to-cloud sync workflows for DHIS2 reporting, replacing paper-to-spreadsheet bottlenecks.',
        'Supervised patient cohort tracking from antenatal enrollment through 18-month infant HIV outcome validation.',
      ],
      value: [
        'Eliminated paper reporting backlogs across remote facilities and improved district data completeness from ~70% to >95%.',
        'Cut district reporting submission lag from 5 days to same-day, eliminating national DHIS2 reporting penalties.',
      ],
      skills: ['DHIS2', 'Health Informatics', 'SQL Data Auditing', 'PMTCT Cohorts', 'Offline-First Workflows'],
    },
    {
      role: 'Founding Board Member & Conference Lead',
      org: 'Cameroon Innovative Health Network (CAMIHN / HETEFA)',
      location: 'Cameroon',
      period: '2025 – 2026',
      current: false,
      track: 'community',
      trackLabel: 'Community & Digital Health Advocacy',
      impact: 'Co-founded the health-tech network; organized and moderated panels for the Cameroon Innovative Health Conference.',
      effort: [
        'Formulated youth health-tech programs and organized keynote panels at the Cameroon Innovative Health Conference.',
        'Connected clinical health workers with digital health researchers across regional health boards.',
      ],
      value: [
        'Built a structured community channel for translating health technology research into clinical practice guidelines.',
      ],
      skills: ['Digital Health Advocacy', 'Conference Leadership', 'Health Informatics'],
    },
    {
      role: 'Digital Health Field Volunteer',
      org: 'Vision in Action Cameroon (VIAC)',
      location: 'South West Region, Cameroon',
      period: '2025 – 2026',
      current: false,
      track: 'clinical',
      trackLabel: 'Health Field Operations',
      impact: 'Advised youth health teams on offline-first survey and mobile data collection tools.',
      effort: [
        'Advised community outreach teams on mobile data collection tools and offline data capture for youth health interventions.',
        'Deployed mobile survey tools for community health workers operating in low-connectivity rural zones.',
      ],
      value: [
        'Ensured uninterrupted survey data capture during remote field outreach without data loss.',
      ],
      skills: ['Mobile Data Collection', 'Offline-First Workflows', 'Field Operations'],
    },
    {
      role: 'Co-Founder & CTO / Project Manager',
      org: 'Ayodah',
      location: 'Buea, Cameroon',
      period: '2022 – 2023',
      current: false,
      track: 'software',
      trackLabel: 'Software Engineering (Purple)',
      impact: 'Built early blood donor registry database schemas that laid the foundation for LifeDrop.',
      effort: [
        'Designed relational database schemas, managed early web application prototyping, and coordinated hospital blood bank outreach.',
        'Conducted user research across clinical wards and emergency units to identify donor communication failure modes.',
      ],
      value: [
        'Validated donor response behaviors across clinical wards, establishing the architectural and operational foundation that directly inspired LifeDrop.',
        'Built a 400+ donor registry with 310 mediated donations across 3 partner hospitals and 5+ NGOs.',
        'Winner, Silicon Mountain Challenge 2023 (Cameroon’s premier startup competition).',
      ],
      skills: ['Relational Databases', 'System Prototyping', 'Health Tech Strategy', 'Product Discovery'],
    },
  ],

  /**
   * Combined experience getter for backwards compatibility with AI Studio routes
   */
  get experience() {
    return [...this.activeRoles, ...this.concludedRoles];
  },

  /**
   * SPEAKING & CIVIC ENGAGEMENTS (Compact section)
   * Pruned one-off workshops and speaking events.
   */
  speakingAndCivic: [
    {
      role: 'Speaker',
      event: 'PyCon & UbuCon Cameroon 2026 (Yaoundé)',
      date: 'September 2026',
      topic: 'Building WhatsApp-Based Health Tech Networks in Low-Connectivity Environments',
      artifacts: 'Gave a talk and a live demo of LifeDrop.',
    },
    {
      role: 'Speaker',
      event: 'SIC Conference 2025',
      date: '2025',
      topic: 'Youth & STEM Innovation in Regional Ecosystems',
      artifacts: 'Presented strategies on grassroots tech enablement.',
    },
    {
      role: 'Participant',
      event: 'YALI Anti-Corruption & Civic Leadership Workshop',
      org: 'Mandela Washington Fellows Alumni Association / US Embassy Yaoundé',
      date: '2022',
      topic: 'Grassroots Anti-Corruption, Organizational Integrity & Public Healthcare Ethics',
    },
  ],

  get speaking() {
    return this.speakingAndCivic;
  },

  projects: [
    {
      name: 'LifeDrop',
      url: 'https://lifedropcm.site/',
      tags: ['WhatsApp Cloud API', 'WhatsApp Flows', 'Node.js', 'Postgres', 'Gemini'],
      description:
        'Emergency blood donor dispatch system operating under extreme cellular data constraints. Asynchronous WhatsApp Cloud API webhooks with idempotent queues, donor-proximity heuristics, and zero-install triage.',
    },
    {
      name: 'CoastClear',
      url: null,
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Computer Vision APIs', 'i18n'],
      description:
        'Multilingual coastal waste monitoring and cleanup logistics platform for conservation teams. Real-time spatial density heatmaps and photographic waste classification.',
    },
    {
      name: 'INKWAVE Platform',
      url: 'https://inkwave-cm.vercel.app/',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Brand Architecture', 'CMS'],
      description:
        'Digital storytelling agency and developer advocacy platform driving technical communication and regional ecosystem activations across Central and West Africa.',
    },
    {
      name: 'AI Clinical Decision-Making Research',
      url: null,
      tags: ['KoboCollect', 'SPSS', 'Clinical research', 'PRISMA'],
      description:
        '387-respondent cross-sectional study at Buea Regional Hospital on clinician AI readiness. KoboCollect pipeline → SPSS analysis → PRISMA-compliant report (92.4% response rate).',
    },
    {
      name: 'Maternal Health Risk Predictor',
      url: null,
      tags: ['Python', 'scikit-learn', 'REST API', 'Clinical ML'],
      description:
        'Logistic regression model on anonymised clinical records. Risk stratification across 5 maternal outcome variables deployed as a lightweight REST endpoint for midwife tablets.',
    },
    {
      name: 'Nurse Intern Assistant',
      url: null,
      tags: ['React Native', 'Expo', 'SQLite', 'Offline-first'],
      description:
        'Offline-first mobile reference tool for nurse interns: drug dosage calculation, emergency resuscitation protocols, and patient handover checklists.',
    },
    {
      name: 'Aunty Queen and MORIA',
      url: null,
      tags: ['ManyChat', 'WhatsApp', 'Health-tech'],
      description:
        'Two bilingual WhatsApp health assistants for Vision in Action Cameroon. Aunty Queen covers family planning and possible pregnancy (8,000+ users); MORIA covers menstrual health.',
    },
  ],

  skills: {
    languages: ['TypeScript', 'JavaScript', 'Python', 'HTML5 / CSS3', 'SQL'],
    frameworks: ['Astro', 'Next.js (App Router)', 'React Native / Expo', 'Tailwind CSS', 'scikit-learn'],
    platforms: ['WhatsApp Cloud API', 'Docker', 'Redis', 'Firebase / Firestore', 'Supabase', 'DHIS2', 'n8n', 'Google Gemini API'],
    clinical: ['SPSS', 'KoboCollect', 'PRISMA', 'Clinical Data Management', 'PMTCT Cohorts', 'Health Informatics'],
    tools: ['Git / GitHub', 'Vercel', 'Figma', 'Offline-First Workflows', 'Low-Bandwidth Optimization'],
  },

  education: [
    {
      degree: 'BSc Nursing (Top-up)',
      institution: 'Gracious Higher Institute of Excellence (mentored by University of Bamenda)',
      period: '2024 – 2026',
      highlights: [
        'Dissertation: AI-assisted clinical decision-making readiness among health workers at Buea Regional Hospital (387 respondents, 92.4% response rate)',
        'Third place, MTN YaMo Pitch Season 4 South West regionals (LifeDrop)',
      ],
    },
    {
      degree: 'HND Nursing',
      institution: 'Gracious Higher Institute of Excellence, Buea',
      period: '2022 – 2024',
      highlights: [
        'Best Overall HND Student',
        'Best Nursing Student, HND',
        'Innovative Excellence Award',
        'Best Creative Thinker',
        'Proactive Student Award',
      ],
    },
  ],

  awards: [
    'Best Overall HND Student',
    'Best Nursing Student, HND',
    'Innovative Excellence Award',
    'Best Creative Thinker',
    'Proactive Student Award',
    '3rd Place, MTN YaMo Pitch Season 4 South West regionals (LifeDrop, 2026)',
    'Winner, Silicon Mountain Challenge 2023 (Ayodah)',
  ],

  certifications: [
    { name: 'Certificate of Training Completion', issuer: 'The Tony Elumelu Foundation' },
    { name: 'Certificate of Business Management Training', issuer: 'The Tony Elumelu Foundation' },
    { name: 'UNLEASH Hack Talent, Certificate of Participation', issuer: 'UNLEASH' },
    { name: 'Medical Abortion Course for Providers', issuer: 'International Planned Parenthood Federation' },
    { name: 'Teaching English as a Foreign Language (TEFL)', issuer: 'Teacher Record' },
    { name: 'Advancing the Role of Women in Politics', issuer: 'Regional Leadership Center East Africa' },
  ],
};

export type MasterCvData = typeof masterCvData;
