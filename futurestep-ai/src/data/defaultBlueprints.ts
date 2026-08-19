import { CareerBlueprint } from '../types';

export const DEFAULT_BSC_NURSING_BLUEPRINT: CareerBlueprint = {
  id: 'bsc-nursing-default',
  title: 'Bachelor of Science in Nursing (B.Sc Nursing)',
  tagline: 'Empowering Clinical Healthcare Leaders, Emergency Specialists & Global Healers',
  passionInput: 'B.Sc Nursing',
  backgroundInput: '10+2 Science (Physics, Chemistry, Biology & English)',
  targetRegion: 'India & Global (USA / UK / Canada / Australia / Gulf)',
  bio: {
    archetype: 'Critical Care Healer & Clinical Operations Leader',
    summary: 'A 4-year premier professional undergraduate degree program structured to build master-level competencies in human anatomy, clinical diagnostics, emergency resuscitation, pharmacology, and patient advocacy. From high school biology entrance mastery to intensive hospital ward rotations and global licensure (NCLEX-RN / OET / NMC UK), this blueprint establishes your roadmap from student to high-impact registered healthcare practitioner.',
    missionStatement: 'To deliver compassionate, evidence-based clinical care, champion patient safety, and innovate healthcare delivery across acute trauma, community health, and international medical frontiers.',
    coreStrengths: [
      'Clinical Diagnosis & Patient Assessment',
      'Anatomy, Human Physiology & Pharmacology',
      'Acute Emergency & ICU Critical Decision-Making',
      'Aseptic Procedures & Advanced Wound Care',
      'Interdisciplinary Healthcare Leadership'
    ],
    idealFor: 'Compassionate individuals with strong scientific interest in human physiology and biology, high emotional stability under pressure, attention to detail, and a desire for high worldwide job security and international mobility.'
  },
  summaryCards: {
    duration: '4 Academic Years (8 Semesters) + Compulsory Rotational Internship',
    difficulty: 'Rigorous (Heavy blend of theoretical sciences + 1200+ clinical bedside hours)',
    estimatedCost: '₹1.5L - ₹8.5L (Govt vs Private India) | $25,000 - $65,000/yr (Overseas)',
    startingSalary: '₹3.8L - ₹7.2L/yr (India) | $65,000 - $95,000/yr (USA / UK / Aus)',
    globalDemand: 'Critical Priority (Global shortage exceeding 5.9 million registered nurses)'
  },
  eligibility: {
    minimumAge: '17 years of age on or before 31st December of admission year',
    academicRequirements: 'Passed 10+2 / Higher Secondary with Physics, Chemistry, Biology (PCB) and English as mandatory subjects from a recognized board (CBSE, ICSE, State Boards).',
    percentageCutoff: 'Minimum 45% - 50% aggregate marks in PCB for General Category (40% for SC/ST/OBC).',
    medicalFitness: 'Valid Medical Fitness Certificate confirming physical stamina, absence of contagious disorders, and standard immunization (Hepatitis B, MMR, Tetanus).'
  },
  entranceExams: [
    {
      name: 'NEET-UG & AIIMS B.Sc Nursing Entrance',
      level: 'National Apex Entrance Level',
      frequency: 'Annual (May - June)',
      pattern: '100 - 180 MCQs covering Physics, Chemistry, Biology (Zoology & Botany), and Nursing Aptitude/General Knowledge.',
      preparationTimeline: '6 to 12 months dedicated preparation with NCERT textbooks and mock series.'
    },
    {
      name: 'State Nursing CETs (e.g. MH-BSc Nursing, KCET, JENPAS UG, UP CNET)',
      level: 'State University Quota',
      frequency: 'Annual (June - August)',
      pattern: 'State syllabus-based MCQs in PCB and English proficiency.',
      preparationTimeline: '4 to 6 months revision of Class 11 and 12 core concepts.'
    },
    {
      name: 'NCLEX-RN (Post-Graduation Licensure for USA/Canada)',
      level: 'International Registered Nurse Licensure',
      frequency: 'Year-round Computerized Adaptive Testing (CAT)',
      pattern: '85 to 150 scenario-based clinical judgment questions assessing safe and effective nursing care.',
      preparationTimeline: '3 to 6 months post-B.Sc with UWorld / Kaplan / Saunders question banks.'
    }
  ],
  milestones: [
    {
      id: 'm-1',
      phase: 'Phase 1: Foundation & Competitive Entrance Clearance',
      timeline: 'Year 0 (Class 12th / Prep Sprint)',
      description: 'Solidify foundational mastery across Class 11th & 12th NCERT Biology, Organic Chemistry, and Physics mechanics while clearing national/state admission cutoffs.',
      tasks: [
        'Complete deep revision of Human Physiology, Genetics, Biotechnology, and Cell Biology from NCERT.',
        'Solve previous 10 years question papers for AIIMS B.Sc, NEET-UG, and target state nursing CETs.',
        'Track official registration deadlines on state nursing council and university portals.',
        'Prepare all identity, domicile, category, and medical fitness certificates in advance.'
      ],
      keyOutcome: 'Secured seat in an INC (Indian Nursing Council) / State Nursing Council recognized accredited nursing college.'
    },
    {
      id: 'm-2',
      phase: 'Phase 2: Pre-Clinical Science & Fundamental Nursing Arts',
      timeline: 'Year 1 & Year 2 of College',
      description: 'Transition into nursing academia: Anatomy & Physiology dissections, Microbiology, Biochemistry, Nursing Foundation procedures, and simulated skill labs.',
      tasks: [
        'Master basic bedside procedures in simulation labs: vital signs recording, catheterization, aseptic IV cannulation, and IM injections.',
        'Learn medical terminology, pharmacological metrics, and patient safety hygiene protocols.',
        'Complete first 150 hours of general ward orientation and patient history taking.',
        'Obtain certified Basic Life Support (BLS) and CPR credentials from the American Heart Association (AHA).'
      ],
      keyOutcome: 'Fluency in pre-clinical sciences and successful transition from simulation labs to supervised live patient care.'
    },
    {
      id: 'm-3',
      phase: 'Phase 3: Core Specializations & Critical Ward Postings',
      timeline: 'Year 3 & Year 4 of College',
      description: 'Immersion in specialized hospital divisions: Medical-Surgical Nursing, Pediatric Care, Obstetric & Gynecological (Maternity) Nursing, Psychiatry, and Community Health.',
      tasks: [
        'Complete 900+ mandatory clinical hours across ICU, Emergency Trauma, Neonatal ICU (NICU), and Operation Theaters.',
        'Perform assisted child deliveries and participate in mass community immunization drives.',
        'Master patient telemetry monitor readings, arterial blood gas (ABG) analysis, and ventilator management.',
        'Conduct an empirical nursing research project or community epidemiological study.'
      ],
      keyOutcome: 'Comprehensive multi-disciplinary clinical judgment across adult, pediatric, and obstetric emergency care.'
    },
    {
      id: 'm-4',
      phase: 'Phase 4: Full-Time Rotational Internship & State Council Licensure',
      timeline: 'Final 6 Months of Program',
      description: 'Intensive full-time hospital shift responsibilities functioning as a student nurse with senior staff supervision.',
      tasks: [
        'Complete 24-week rotating shift schedule including night shifts, casualty triage, and surgical recovery.',
        'Submit finalized clinical logbooks signed by nursing superintendents and faculty deans.',
        'Apply for official Registered Nurse (RN) and Registered Midwife (RM) registration from the State Nursing Council.',
        'Participate in on-campus hospital placement drives (Apollo, Max, Fortis, Medanta, AIIMS Contractual).'
      ],
      keyOutcome: 'Awarded B.Sc Nursing Degree and official State Nursing Council Licensure (RN/RM Number).'
    },
    {
      id: 'm-5',
      phase: 'Phase 5: Specialization, Masters or Overseas Licensure (Global RN)',
      timeline: 'Year 5 Onward (Professional Practice)',
      description: 'Elevate your career into high-paying super-specialties, clinical nurse leadership, or overseas migration to high-compensation healthcare systems.',
      tasks: [
        'Gain 1-2 years of solid intensive care (ICU/Emergency) bedside hospital experience.',
        'For USA/Canada: Clear NCLEX-RN and IELTS (Academic 7.0+) or OET (Grade B in all sub-tests).',
        'For UK/Ireland: Complete NMC UK Computer-Based Test (CBT) and Objective Structured Clinical Examination (OSCE).',
        'Consider M.Sc Nursing or Nurse Practitioner (NP) programs in Cardiology, Oncology, Critical Care, or Hospital Administration.'
      ],
      keyOutcome: 'High-earning Clinical Specialist, Nurse Practitioner, Nursing Officer in Government hospitals, or Overseas Registered Nurse.'
    }
  ],
  topCollegesAndPathways: [
    {
      name: 'All India Institute of Medical Sciences (AIIMS)',
      location: 'New Delhi, Rishikesh, Bhopal, Jodhpur & Bhubaneswar',
      type: 'Premier Central Government Medical Institute',
      features: 'Highest clinical exposure, government stipend, state-of-the-art super-specialty hospitals, tuition fees under ₹5,000.'
    },
    {
      name: 'Christian Medical College (CMC)',
      location: 'Vellore, Tamil Nadu',
      type: 'Premier Autonomous Medical College',
      features: 'Consistently ranked among the top nursing faculties in Asia, world-class bedside nurse-patient ratio, high international placement.'
    },
    {
      name: 'Post Graduate Institute of Medical Education and Research (PGIMER)',
      location: 'Chandigarh',
      type: 'Apex National Institute',
      features: 'Advanced tertiary healthcare exposure, cutting-edge clinical research facilities, high selection rate for government nursing officers.'
    },
    {
      name: 'King George’s Medical University (KGMU) / AFMC College of Nursing',
      location: 'Lucknow / Pune',
      type: 'Government / Military Healthcare',
      features: 'Extensive emergency caseload, disciplined military nursing service (MNS) commission tracks, full medical scholarship benefits.'
    }
  ],
  skillsMatrix: [
    {
      category: 'Core Clinical Proficiencies',
      items: [
        'Aseptic Venipuncture & Phlebotomy',
        'Electrocardiogram (ECG) & Telemetry Interpretation',
        'Mechanical Ventilator & Oxygen Therapy Management',
        'Advanced Wound Debridement & Burn Dressing',
        'Emergency Drug Dosage Arithmetic & Syringe Pumps',
        'Catheterization & Nasogastric Intubation'
      ]
    },
    {
      category: 'Psychological & Interpersonal Arsenal',
      items: [
        'Empathetic Patient & Family Grief Counseling',
        'Crisis De-escalation & High-Stress Composure',
        'Structured ISBAR Shift Handover Precision',
        'Medical Ethics & Patient Confidentiality (HIPAA)',
        'Multicultural & Multilingual Healthcare Adaptability'
      ]
    },
    {
      category: 'Medical Technology & Health Systems',
      items: [
        'Electronic Health Record (EHR / Epic / Cerner) Management',
        'Automated External Defibrillator (AED) Operation',
        'Infusion Pump & Syringe Driver Calibration',
        'Hospital Infection Control & Bio-Medical Waste Protocols'
      ]
    }
  ],
  readingAndResources: [
    {
      title: "Brunner & Suddarth's Textbook of Medical-Surgical Nursing",
      type: 'Clinical Gold Standard Reference',
      author: 'Janice L. Hinkle & Kerry H. Cheever'
    },
    {
      title: 'Ross & Wilson Anatomy and Physiology in Health and Illness',
      type: 'Foundational Pre-Clinical Guide',
      author: 'Anne Waugh & Allison Grant'
    },
    {
      title: 'Saunders Comprehensive Review for the NCLEX-RN Examination',
      type: 'International Licensure Mastery',
      author: 'Linda Anne Silvestri & Angela Silvestri'
    },
    {
      title: 'Lippincott Manual of Nursing Practice',
      type: 'Bedside Protocol Handbook',
      author: 'Sandra M. Nettina'
    },
    {
      title: 'K.D. Tripathi’s Essentials of Medical Pharmacology',
      type: 'Drug Action & Dosage Reference',
      author: 'K.D. Tripathi'
    }
  ],
  careerPathsAndROI: [
    {
      role: 'Staff Nurse (ICU / Emergency / Cardiac Care)',
      startingPay: '₹4.2L - ₹7.0L/yr (India)',
      midCareerPay: '₹9.0L - ₹15.0L/yr (India)',
      growth: 'High'
    },
    {
      role: 'Government Nursing Officer (AIIMS / Railway / ESIC)',
      startingPay: '₹9.5L - ₹12.5L/yr (7th Pay Commission Level 7)',
      midCareerPay: '₹16.0L - ₹24.0L/yr + Perks & Quarters',
      growth: 'Very High (Permanent Tenure & Pension)'
    },
    {
      role: 'International Registered Nurse (USA / Canada via NCLEX)',
      startingPay: '$72,000 - $95,000/yr (approx ₹60L - ₹80L)',
      midCareerPay: '$110,000 - $145,000/yr',
      growth: 'Exponential (Green Card / Permanent Residency pathways)'
    },
    {
      role: 'Nurse Practitioner / Clinical Nurse Specialist (M.Sc / NP)',
      startingPay: '₹8.0L - ₹14.0L/yr',
      midCareerPay: '₹20.0L - ₹35.0L/yr ($125,000+ abroad)',
      growth: 'High Authority & Autonomous Prescribing Rights'
    },
    {
      role: 'Hospital Quality Auditor / Infection Control Specialist',
      startingPay: '₹6.5L - ₹10.0L/yr',
      midCareerPay: '₹15.0L - ₹28.0L/yr',
      growth: 'Fast Corporate Healthcare Track'
    }
  ],
  challengesAndTruths: [
    {
      challenge: 'Demanding 12-Hour Night Shifts & Physical Fatigue',
      reality: 'Staff nurses walk 8,000 to 12,000 steps per shift, lift patients, and rotate between day and night rosters.',
      strategy: 'Maintain strict sleep hygiene with blackout curtains, wear medical-grade compression stockings, practice ergonomic biomechanics when transferring patients, and prioritize protein-rich nutrition.'
    },
    {
      challenge: 'Emotional Compassion Fatigue & Stress',
      reality: 'Caring for critically ill patients, managing anxious relatives, and facing patient loss creates psychological strain.',
      strategy: 'Participate in clinical debrief sessions, establish healthy work-life compartmentalization, and never hesitate to utilize healthcare employee psychological counseling.'
    },
    {
      challenge: 'Strict Verification Paperwork for Overseas Migration',
      reality: 'Foreign nursing boards require meticulous clinical hour transcript verifications, syllabus mapping, and license attestations.',
      strategy: 'Maintain both physical and cloud-backed copies of every clinical logbook, semester marksheet, course syllabus copy, and hospital experience letter with official stamps from Day 1.'
    }
  ],
  faqs: [
    {
      question: 'Is NEET mandatory for B.Sc Nursing in India?',
      answer: 'NEET-UG is mandatory for premier central institutes like AIIMS, JIPMER, and central university affiliated colleges. Several states (like Maharashtra, Karnataka, UP, West Bengal) also conduct their own centralized entrance tests (CETs). Always verify the current notification of your target university.'
    },
    {
      question: 'What is the key difference between GNM and B.Sc Nursing?',
      answer: 'GNM (General Nursing & Midwifery) is a 3-year diploma, while B.Sc Nursing is a 4-year recognized degree. B.Sc graduates are directly eligible for Class-1 Government Nursing Officer exams (Level 7 pay scale), direct entry to M.Sc programs, and have a much faster evaluation route for overseas visas (USA, UK, Canada).'
    },
    {
      question: 'Can male candidates apply for B.Sc Nursing?',
      answer: 'Absolutely! While historically some colleges were women-only, today most government medical colleges, AIIMS, and private universities admit male students, who have equal career prospects and high demand in emergency, psychiatric, and surgical ICU units.'
    },
    {
      question: 'How do I start preparing for NCLEX-RN during college?',
      answer: 'Focus deeply on conceptual understanding during 3rd and 4th-year Medical-Surgical, Pharmacology, and Obstetric rotations. Practice 20-30 NCLEX-style rationalization questions weekly starting in your final year using standard Saunders or UWorld resources.'
    }
  ]
};

export const INITIAL_NOTEBOOK_SOURCES = [
  {
    id: 'src-1',
    title: 'B.Sc Nursing 4-Year Curriculum & Clinical Hours Breakdown',
    content: `Total Program Duration: 4 Academic Years (8 Semesters).
Clinical Hours Requirement: Minimum 1,200 hours of bedside clinical postings across:
- Foundations of Nursing & First Aid (150 hours)
- Medical-Surgical Nursing (400 hours)
- Child Health / Pediatric Nursing (150 hours)
- Mental Health / Psychiatric Nursing (100 hours)
- Midwifery & Obstetrical Nursing (250 hours)
- Community Health Nursing (150 hours)
Compulsory 24-week rotational internship in final semester.`,
    type: 'syllabus' as const,
    tags: ['curriculum', 'clinical-hours', 'accreditation'],
    addedAt: '2026-08-18'
  },
  {
    id: 'src-2',
    title: 'Global Licensure Pathways: NCLEX-RN (USA/Canada) & NMC UK',
    content: `USA Pathway:
1. Graduate with INC accredited B.Sc Nursing degree.
2. Credentials Evaluation via CGFNS (Commission on Graduates of Foreign Nursing Schools).
3. State Board of Nursing eligibility approval (e.g. Texas, New York, Illinois).
4. Clear NCLEX-RN Computer Adaptive Test (CAT).
5. Clear English Language Test: IELTS Academic (Overall 7.0, Speaking 7.0) or OET (Grade B).
6. VisaScreen Certificate issued -> EB-3 Healthcare Immigrant Visa processing.`,
    type: 'exam_prep' as const,
    tags: ['overseas', 'nclex', 'visa', 'cgfns'],
    addedAt: '2026-08-18'
  },
  {
    id: 'src-3',
    title: 'High-Yield Entrance Biology & Chemistry Focus Areas',
    content: `Crucial Topics for Nursing CET / NEET Biology:
1. Human Anatomy & Physiology: Cardiac cycle, ECG, Nephron filtration, Endocrine hormones, Nervous reflex arc.
2. Human Health & Disease: Infectious pathogens, Immunity (Innate vs Acquired), Antibodies (IgG, IgA, IgM), Vaccine types.
3. Genetics & Evolution: Mendelian inheritance, DNA replication, Transcription & Translation.
4. Cell Biology: Mitosis, Meiosis, Organelle functions.
Chemistry: Solutions, Chemical Kinetics, Coordination Compounds, Biomolecules & Polymers.`,
    type: 'note' as const,
    tags: ['entrance-exam', 'study-notes', 'biology'],
    addedAt: '2026-08-18'
  }
];
