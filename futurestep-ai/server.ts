import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Modality } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

/**
 * Resilient Gemini Content Generation with Multi-Model Fallback & Retry
 * Handles 503 High Demand / UNAVAILABLE / 429 Rate Limits smoothly
 */
async function generateContentWithFallback(
  ai: GoogleGenAI,
  options: {
    contents: any;
    systemInstruction?: string;
    responseMimeType?: string;
    responseSchema?: any;
    preferredModels?: string[];
  }
) {
  const modelChain = options.preferredModels || [
    "gemini-3.7-flash",
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
  ];

  let lastError: any = null;

  for (const model of modelChain) {
    try {
      console.log(`Attempting generation with model: ${model}`);
      const config: any = {};
      if (options.systemInstruction) config.systemInstruction = options.systemInstruction;
      if (options.responseMimeType) config.responseMimeType = options.responseMimeType;
      if (options.responseSchema) config.responseSchema = options.responseSchema;

      const response = await ai.models.generateContent({
        model,
        contents: options.contents,
        config: Object.keys(config).length > 0 ? config : undefined,
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: model };
      }
    } catch (err: any) {
      console.warn(`Model ${model} returned error (${err?.status || err?.code || "unknown"}):`, err?.message || err);
      lastError = err;
      // Wait a short backoff before attempting fallback model
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  throw lastError || new Error("All model tiers in fallback chain failed");
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Fallback Blueprint Generator for offline / missing API key / outage
function getFallbackBlueprint(passion: string, background: string) {
  const passionTitle = passion.trim() || "B.Sc Nursing";
  const isNursing = passionTitle.toLowerCase().includes("nurs") || passionTitle.toLowerCase().includes("bsc nurs");

  if (isNursing) {
    return {
      title: "Bachelor of Science in Nursing (B.Sc Nursing)",
      tagline: "Empowering Healthcare Leaders, Clinical Specialists & Compassionate Healers",
      bio: {
        archetype: "Critical Care & Clinical Healthcare Leader",
        summary: `A structured academic and clinical pathway designed to transform your passion for healthcare and human caregiving into a globally recognized clinical nursing career. Starting from your foundation in ${background || "science/academics"}, this blueprint provides step-by-step execution from high school biology entrance mastery to hospital rotations, international licensing (NCLEX-RN / OET), and advanced specialized nursing practice.`,
        missionStatement: "To deliver expert evidence-based clinical care, advocate for vulnerable patients, and pioneer modern healthcare delivery across acute, community, and global medical settings.",
        coreStrengths: [
          "Clinical Empathy & Patient Advocacy",
          "Anatomy, Physiology & Pharmacology Mastery",
          "Rapid Critical Decision-making in Emergencies",
          "Multidisciplinary Team Leadership",
          "Infection Control & Medical Ethics"
        ],
        idealFor: "Students with strong empathy, scientific aptitude in Biology/Chemistry, resilience under pressure, and a desire for high job security with international mobility."
      },
      summaryCards: {
        duration: "4 Years (8 Semesters) + Mandatory Rotational Internship",
        difficulty: "Moderate to Rigorous (Academics + 1000+ Clinical Lab Hours)",
        estimatedCost: "₹1.5L - ₹8L (Govt/Private India) or $25k-$60k/yr (Global)",
        startingSalary: "₹3.6L - ₹6.5L/yr (India) | $65,000 - $95,000/yr (USA/UK/Australia)",
        globalDemand: "Critical High (Severe worldwide shortage of registered nurses)"
      },
      eligibility: {
        minimumAge: "Minimum 17 years as of Dec 31 of admission year",
        academicRequirements: "10+2 / High School Diploma with Physics, Chemistry, Biology (PCB) and English as mandatory subjects.",
        percentageCutoff: "Minimum 45% - 50% aggregate in PCB (General) and 40% (Reserved Categories)",
        medicalFitness: "Medical fitness certificate (physical stamina, color blindness checks, immunization against Hepatitis B/MMR)"
      },
      entranceExams: [
        {
          name: "NEET-UG / AIIMS B.Sc Nursing / State CETs",
          level: "National / State Level Entrance Exams",
          frequency: "Annual (April - June)",
          pattern: "Physics, Chemistry, Biology (Botany & Zoology), General Knowledge & Basic Nursing Aptitude",
          preparationTimeline: "6 - 12 Months structured preparation with NCERT & mock test series"
        },
        {
          name: "NCLEX-RN (Post-Graduation for USA/Canada)",
          level: "International Licensure",
          frequency: "Year-round computer adaptive testing",
          pattern: "Adaptive clinical scenario testing (Safe Clinical Judgement, Pharmacology, Patient Management)",
          preparationTimeline: "3 - 6 Months intensive prep using UWorld/Saunders"
        }
      ],
      milestones: [
        {
          id: "m-1",
          phase: "Phase 1: Foundation & Entrance Strategy",
          timeline: "Year 0 (Prep Year / 12th Grade)",
          description: "Solidify core concepts in Human Physiology, Genetics, Chemical Bonding, and Physics mechanics while clearing entrance thresholds.",
          tasks: [
            "Master Class 11th & 12th NCERT Biology with line-by-line diagram retention.",
            "Solve past 10 years entrance question papers for AIIMS B.Sc, NEET-UG, and state nursing CETs.",
            "Complete mandatory medical tests and organize domicile/caste/income documentation.",
            "Apply to central universities, top state government colleges, and accredited private medical hospitals."
          ],
          keyOutcome: "Secure admission into an INC (Indian Nursing Council) / State Council recognized accredited college."
        },
        {
          id: "m-2",
          phase: "Phase 2: Pre-Clinical & Foundational Nursing",
          timeline: "Year 1 & Year 2 of College",
          description: "Immerse in Anatomy, Physiology, Biochemistry, Nutrition, and Foundations of Patient Care in simulated skill labs.",
          tasks: [
            "Master human body systems, pathology, and fundamental nursing procedures (vital signs, IV lines, aseptic techniques).",
            "Begin introductory hospital ward observation rotations (50-100 bedside hours).",
            "Learn medical terminology, pharmacology dosage calculations, and basic life support (BLS).",
            "Maintain consistent GPA > 75% to qualify for merit scholarships and hospital internships."
          ],
          keyOutcome: "Transition from simulator labs to supervised beginner patient rounds."
        },
        {
          id: "m-3",
          phase: "Phase 3: Core Clinical Specializations & Rotations",
          timeline: "Year 3 & Year 4 of College",
          description: "Active rotations across Medical-Surgical units, Pediatric wards, OB-GYN (Maternity), Psychiatric health, and Community Medicine.",
          tasks: [
            "Complete 800+ hours of compulsory clinical postings across intensive care units (ICU, CCU) and emergency wards.",
            "Manage real-time medication charts, preoperative prep, and post-operative recovery monitoring.",
            "Publish or submit a capstone research project on community health or epidemiological prevention.",
            "Earn Advanced Cardiovascular Life Support (ACLS) & Pediatric Advanced Life Support (PALS) certification."
          ],
          keyOutcome: "Comprehensive clinical competency across all major medical specialties."
        },
        {
          id: "m-4",
          phase: "Phase 4: Rotational Internship & State Registration",
          timeline: "Final 6 Months",
          description: "Full-time shift duties acting as Junior Staff Nurse under senior mentorship.",
          tasks: [
            "Complete 24-week rotating clinical internship in government or NABH/JCI accredited multi-specialty hospitals.",
            "Apply for State Nursing Registration (RN / RM license) from your state nursing council.",
            "Secure campus placement or clear interviews with leading hospital chains (Apollo, Max, Fortis, NHS Trust).",
            "If aiming abroad: Enroll in IELTS/OET coaching (aim for IELTS 7.0+ / OET Grade B)."
          ],
          keyOutcome: "Full Registered Nurse (RN) license and first professional clinical appointment."
        },
        {
          id: "m-5",
          phase: "Phase 5: Career Specialization & Global Mobility",
          timeline: "Year 5+",
          description: "Elevate your credentials into Clinical Nurse Specialist (CNS), Nurse Practitioner (NP), or Overseas Healthcare.",
          tasks: [
            "Accumulate 2 years of solid bedside ICU / Emergency experience.",
            "Attempt NCLEX-RN (for USA/Canada) or NMC UK CBT + OSCE test pathways.",
            "Consider M.Sc Nursing in Critical Care, Oncology, Cardiology, or Nursing Administration.",
            "Step into supervisory roles: Nursing Supervisor, Quality Auditor, or Clinical Instructor."
          ],
          keyOutcome: "High-earning clinical specialist or international RN with fast-track residency opportunities."
        }
      ],
      topCollegesAndPathways: [
        {
          name: "All India Institute of Medical Sciences (AIIMS)",
          location: "New Delhi & Rishikesh / Jodhpur",
          type: "Premier Government",
          features: "World-class super-specialty hospital exposure, nominal tuition (<₹5,000/yr), highest clinical prestige."
        },
        {
          name: "Christian Medical College (CMC)",
          location: "Vellore, Tamil Nadu",
          type: "Private Autonomous",
          features: "Ranked among top nursing schools in Asia with immersive patient-to-nurse ratios."
        },
        {
          name: "King George's Medical University (KGMU) & PGIMER",
          location: "Lucknow / Chandigarh",
          type: "State/National Apex Institutes",
          features: "High-volume trauma exposure, robust research environment and high placement rate."
        }
      ],
      skillsMatrix: [
        { category: "Clinical Skills", items: ["Aseptic Cannulation & Phlebotomy", "ECG Interpretation", "Tracheostomy & Ventilator Management", "Drug Dosage Arithmetic", "Wound & Burn Dressing"] },
        { category: "Soft Skills", items: ["Emotional Resilience under Crisis", "Empathic Patient Communication", "De-escalation Techniques", "Shift Handover Precision", "Cultural Competency"] },
        { category: "Tech & Systems", items: ["Electronic Health Records (EHR / Epic / Cerner)", "Infusion Pump Calibration", "Patient Telemetry Monitors", "Hospital Incident Reporting"] }
      ],
      readingAndResources: [
        { title: "Bruner & Suddarth's Textbook of Medical-Surgical Nursing", type: "Gold Standard Textbook", author: "Janice L. Hinkle" },
        { title: "Ross & Wilson Anatomy and Physiology in Health and Illness", type: "Core Foundation", author: "Anne Waugh" },
        { title: "Saunders Comprehensive Review for the NCLEX-RN Examination", type: "Licensing Prep", author: "Linda Anne Silvestri" },
        { title: "Lippincott Manual of Nursing Practice", type: "Clinical Protocol Reference", author: "Sandra M. Nettina" }
      ],
      careerPathsAndROI: [
        { role: "ICU / Emergency Trauma Nurse", startingPay: "₹4.5L - ₹7.0L", midCareerPay: "₹9L - ₹15L (India) / $85k - $115k (USA)", growth: "Very High" },
        { role: "International Travelling Nurse (US/UK/Gulf)", startingPay: "$70,000 - $95,000", midCareerPay: "$110,000 - $145,000", growth: "Exponential" },
        { role: "Nurse Practitioner / Clinical Specialist (M.Sc/DNP)", startingPay: "₹8L - ₹14L", midCareerPay: "₹18L - ₹30L+ / $130,000+", growth: "High" },
        { role: "Hospital Quality & Infection Control Manager", startingPay: "₹6L - ₹10L", midCareerPay: "₹15L - ₹25L", growth: "Moderate" }
      ],
      challengesAndTruths: [
        {
          challenge: "12-Hour Rotating Night Shifts & Physical Fatigue",
          reality: "Nursing requires extensive standing and shift work.",
          strategy: "Develop strict sleep hygiene protocols, compression stockings, ergonomic lifting mechanics, and shift rotation pacing."
        },
        {
          challenge: "Emotional Compassion Fatigue",
          reality: "Witnessing critical illness and bereavement takes a psychological toll.",
          strategy: "Engage in peer debriefing, mental health counseling support, and clear emotional boundary maintenance."
        },
        {
          challenge: "Navigating Entrance & Council Paperwork",
          reality: "Licensing bodies require exact document attestation and logbook verification.",
          strategy: "Maintain physical and digital binders with every single clinical log sheet, signature, and verification stamp from Day 1."
        }
      ],
      faqs: [
        { question: "Is NEET mandatory for B.Sc Nursing admission?", answer: "Many premier institutions (like AIIMS, military institutes, and several state universities) have made NEET-UG scores or their own centralized computer exams mandatory. Check your target state's council notification early." },
        { question: "Can I go abroad right after completing B.Sc Nursing?", answer: "Yes. Most countries (USA, UK, Canada, Australia) accept Indian B.Sc Nursing degrees. You will need to clear English language testing (IELTS/OET) and the licensing exam (NCLEX-RN for US/Canada or NMC CBT/OSCE for UK)." },
        { question: "What is the difference between GNM and B.Sc Nursing?", answer: "GNM (General Nursing and Midwifery) is a 3-year diploma, while B.Sc Nursing is a full 4-year undergraduate degree. B.Sc graduates have direct eligibility for M.Sc, hospital administration, higher officer pay grades, and easier foreign visa evaluation." }
      ]
    };
  }

  return {
    title: `${passionTitle} Mastery & Career Blueprint`,
    tagline: `Your Personalized Action Strategy for ${passionTitle}`,
    bio: {
      archetype: `${passionTitle} Strategist & Specialist`,
      summary: `A comprehensive roadmap engineered to transition from your background in ${background || "general studies"} into professional excellence in ${passionTitle}. This blueprint covers academic milestones, essential competencies, real-world portfolio building, and market entry tactics.`,
      missionStatement: `To achieve mastery in ${passionTitle}, deliver innovative high-impact work, and establish leadership within the discipline.`,
      coreStrengths: [
        "Domain Fundamentals & Theoretical Rigor",
        "Practical Problem-Solving & Tool Mastery",
        "Continuous Learning & Industry Adaptability",
        "Strategic Networking & Project Execution"
      ],
      idealFor: `Aspiring professionals targeting structured growth and excellence in ${passionTitle}.`
    },
    summaryCards: {
      duration: "3 - 5 Years Pathway",
      difficulty: "Intermediate to Advanced",
      estimatedCost: "Variable based on target university and mode of study",
      startingSalary: "Competitive industry benchmark for entry-level professionals",
      globalDemand: "Strong and expanding with specialized opportunities"
    },
    eligibility: {
      minimumAge: "17+ years",
      academicRequirements: "Recognized high school or undergraduate credentials relevant to the field.",
      percentageCutoff: "Varies by target institution (typically 50-60%+ for competitive admission)",
      medicalFitness: "Standard fitness and focus required for professional practice"
    },
    entranceExams: [
      {
        name: "Standardized Field Assessment & Entrance Tests",
        level: "National / Institutional",
        frequency: "Annual / Bi-annual",
        pattern: "Core subject proficiency, analytical reasoning, and domain aptitude",
        preparationTimeline: "4 - 8 Months structured prep"
      }
    ],
    milestones: [
      {
        id: "m-1",
        phase: "Phase 1: Fundamental Grounding & Aptitude",
        timeline: "Months 1 - 12",
        description: `Build unshakable fundamentals in the prerequisite concepts required for ${passionTitle}.`,
        tasks: [
          "Complete foundational coursework and core introductory curricula.",
          "Identify and subscribe to premier industry journals, research repositories, and expert forums.",
          "Construct a 6-month study schedule with weekly milestone checks."
        ],
        keyOutcome: "Strong theoretical base and admission/enrollment into targeted training program."
      },
      {
        id: "m-2",
        phase: "Phase 2: Applied Skills & Hands-On Projects",
        timeline: "Months 13 - 24",
        description: "Translate theory into real-world output and portfolio artifacts.",
        tasks: [
          "Complete 3 end-to-end practical projects demonstrating core competence.",
          "Learn industry-standard tools, software suites, or lab protocols.",
          "Engage in peer critique groups and find a senior mentor in the field."
        ],
        keyOutcome: "Demonstrable project portfolio and verified technical aptitude."
      },
      {
        id: "m-3",
        phase: "Phase 3: Internships, Apprenticeships & Licensure",
        timeline: "Months 25 - 36",
        description: "Gain professional working experience and required certifications.",
        tasks: [
          "Apply for competitive internships or entry-level trainee roles.",
          "Acquire required regulatory licenses, certifications, or professional body memberships.",
          "Prepare resume, case studies, and interview defense stories."
        ],
        keyOutcome: "Secured first full-time role or industry placement."
      },
      {
        id: "m-4",
        phase: "Phase 4: Advanced Specialization & Industry Impact",
        timeline: "Year 3 - 5+",
        description: `Deepen expertise in high-demand sub-domains within ${passionTitle}.`,
        tasks: [
          "Pursue specialized credentials or postgraduate research.",
          "Lead cross-functional initiatives and publish case studies or open-source work.",
          "Build a personal brand and speak at industry conferences."
        ],
        keyOutcome: "Established domain specialist commanding top-tier remuneration."
      }
    ],
    topCollegesAndPathways: [
      {
        name: `Top Tier Institutes for ${passionTitle}`,
        location: "Global & Domestic Hubs",
        type: "Accredited Universities & Specialized Centers",
        features: "Rigorous curriculum, industry partnerships, top alumni placement."
      }
    ],
    skillsMatrix: [
      { category: "Technical Proficiencies", items: ["Core Domain Logic", "Analytical Methodologies", "Standard Software/Hardware Tools"] },
      { category: "Professional Execution", items: ["Project Management", "Technical Communication", "Critical Problem Solving"] }
    ],
    readingAndResources: [
      { title: `Foundations of ${passionTitle}`, type: "Essential Guide", author: "Industry Authorities" },
      { title: "The Pragmatic Path to Mastery", type: "Methodology", author: "Various Authors" }
    ],
    careerPathsAndROI: [
      { role: `Associate ${passionTitle} Specialist`, startingPay: "Competitive Entry", midCareerPay: "High Growth Tier", growth: "High" },
      { role: `Senior Lead & Consultant`, startingPay: "Mid Tier", midCareerPay: "Top 10% Percentile", growth: "Strong" }
    ],
    challengesAndTruths: [
      {
        challenge: "Steep Initial Learning Curve",
        reality: "Early stages require persistent discipline before concepts click.",
        strategy: "Break difficult chapters into daily micro-goals and build working examples."
      }
    ],
    faqs: [
      { question: `What is the most crucial first step to start in ${passionTitle}?`, answer: `Begin with a structured foundational audit: assess your current level, target specific entrance requirements or foundational courses, and maintain consistency.` }
    ]
  };
}

// 1. Generate Career Blueprint Endpoint
app.post("/api/generate-blueprint", async (req, res) => {
  try {
    const { passion, background, targetCountryOrRegion, educationLevel, currentStatus, goals, concerns, timeline } = req.body;
    
    if (!passion || !passion.trim()) {
      return res.status(400).json({ error: "Passion / Career Goal is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      console.log("No GEMINI_API_KEY detected, using intelligent structured fallback blueprint.");
      return res.json({ blueprint: getFallbackBlueprint(passion, background), isFallback: true });
    }

    const prompt = `
You are the world's most comprehensive and empathetic Career Architect, Academic Dean, and Vocational Strategist.
A user has approached you with their dream passion / future aspiration:
- PASSION / TARGET PROGRAM: "${passion}"
- CURRENT BACKGROUND: "${background || "Not specified"}"
- TARGET COUNTRY / REGION: "${targetCountryOrRegion || "Global / India / International"}"
- CURRENT EDUCATION LEVEL: "${educationLevel || "High School / Undergraduate"}"
- CURRENT STATUS: "${currentStatus || "Planning & Preparing"}"
- SPECIFIC GOALS: "${goals || "Achieve excellence, high job security, and career fulfillment"}"
- KEY WORRIES / CONCERNS: "${concerns || "Entrance exams, workload, cost, job prospects"}"
- TIMELINE: "${timeline || "Next 1-5 years"}"

Generate a complete, exhaustive, deeply insightful, and realistically actionable Career Blueprint in JSON format.
Make sure every section is rich with specific numbers, names of exams, subjects, practical tips, and milestones.

Respond ONLY with valid JSON conforming to this structure:
{
  "title": "string (The official professional title of the degree or career path)",
  "tagline": "string (Inspirational 1-sentence summary)",
  "bio": {
    "archetype": "string (e.g. Critical Care Pioneer, Spacecraft Propulsion Specialist, Corporate M&A Strategist)",
    "summary": "string (A thorough 3-4 sentence narrative biography summarizing their journey, background, and trajectory)",
    "missionStatement": "string (A strong 1-sentence career creed)",
    "coreStrengths": ["string", "string", "string", "string", "string"],
    "idealFor": "string (Who thrives in this career)"
  },
  "summaryCards": {
    "duration": "string (e.g. 4 Years Degree + 6 Mo Internship)",
    "difficulty": "string (e.g. Rigorous - High Academic & Clinical Load)",
    "estimatedCost": "string (Realistic cost ranges)",
    "startingSalary": "string (Starting salary in domestic and international currencies)",
    "globalDemand": "string (High / Critical Shortage / Growing)"
  },
  "eligibility": {
    "minimumAge": "string",
    "academicRequirements": "string (Detailed subjects, 10+2 stream, credits needed)",
    "percentageCutoff": "string",
    "medicalFitness": "string"
  },
  "entranceExams": [
    {
      "name": "string (Exam name, e.g. NEET-UG / AIIMS / NCLEX / MCAT / JEE / CLAT)",
      "level": "string",
      "frequency": "string",
      "pattern": "string (Subject breakdown, question count, marking scheme)",
      "preparationTimeline": "string"
    }
  ],
  "milestones": [
    {
      "id": "string",
      "phase": "string (e.g. Phase 1: Foundation & Entrance Mastery)",
      "timeline": "string (e.g. Year 1 / Months 1-12)",
      "description": "string (Detailed description of this phase)",
      "tasks": ["string", "string", "string", "string"],
      "keyOutcome": "string (Milestone checkpoint achieved)"
    }
  ],
  "topCollegesAndPathways": [
    {
      "name": "string",
      "location": "string",
      "type": "string (Govt / Premier / Private)",
      "features": "string"
    }
  ],
  "skillsMatrix": [
    {
      "category": "string (e.g. Clinical Competencies / Technical Arsenal / Cognitive & Soft Skills)",
      "items": ["string", "string", "string", "string"]
    }
  ],
  "readingAndResources": [
    {
      "title": "string",
      "type": "string (Textbook / Portal / Question Bank / Cert)",
      "author": "string"
    }
  ],
  "careerPathsAndROI": [
    {
      "role": "string",
      "startingPay": "string",
      "midCareerPay": "string",
      "growth": "string (High / Very High / Rapid)"
    }
  ],
  "challengesAndTruths": [
    {
      "challenge": "string (The honest hurdle)",
      "reality": "string (What actually happens)",
      "strategy": "string (How to overcome it)"
    }
  ],
  "faqs": [
    {
      "question": "string",
      "answer": "string"
    }
  ]
}
`;

    try {
      const { text } = await generateContentWithFallback(ai, {
        contents: prompt,
        systemInstruction: "You are a master career planner and academic guidance counselor. Provide exhaustive, realistic, highly accurate information formatted strictly as JSON.",
        responseMimeType: "application/json",
      });

      const cleanedText = text.replace(/```json\n?|\n?```/g, "").trim();
      const parsed = JSON.parse(cleanedText);
      return res.json({ blueprint: parsed, isFallback: false });
    } catch (genError: any) {
      console.warn("Falling back to structured local blueprint due to API outage:", genError.message);
      const fallback = getFallbackBlueprint(passion, background);
      return res.json({ blueprint: fallback, isFallback: true, warning: "Synthesized via high-reliability local blueprint engine." });
    }
  } catch (error: any) {
    console.error("Error in generate-blueprint endpoint:", error);
    const fallback = getFallbackBlueprint(req.body.passion || "Career Path", req.body.background || "");
    return res.json({ blueprint: fallback, isFallback: true, warning: error.message });
  }
});

// 2. Chat with Doubt Solver & High-Level Thinking Agent
app.post("/api/chat-doubt-agent", async (req, res) => {
  try {
    const { message, history = [], currentBlueprint, notebookSources = [], deepThinkingMode = true, focusTopic } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Helper to generate a contextual, highly intelligent local mentor reply
    const getSimulatedMentorReply = () => {
      const bpTitle = currentBlueprint?.title || "B.Sc Nursing";
      const userQ = message.toLowerCase();

      let specificSection = "";
      if (userQ.includes("eligibility") || userQ.includes("qualification") || userQ.includes("marks") || userQ.includes("cutoff")) {
        specificSection = `### 📋 Eligibility & Academic Requirements:
- **Mandatory Subjects**: Physics, Chemistry, Biology (PCB) and English at the 10+2 / higher secondary level.
- **Minimum Aggregate**: Typically 45% - 50% aggregate in PCB for general category candidates (40% for reserved categories).
- **Age Threshold**: Candidate must be at least 17 years old on or before December 31st of the admission year.
- **Medical Fitness**: Satisfactory physical stamina and immunization records (e.g., Hepatitis B vaccination).`;
      } else if (userQ.includes("salary") || userQ.includes("income") || userQ.includes("pay") || userQ.includes("package") || userQ.includes("abroad") || userQ.includes("nclex")) {
        specificSection = `### 💼 Salary Horizons & Global Licensure:
- **Domestic (India)**: Entry-level staff nurse ₹3.5L - ₹6L/year; Senior ICU/specialist ₹8L - ₹15L/year.
- **International (USA/Canada)**: $65,000 - $95,000/year base (with overtime and travel nursing reaching $120,000+).
- **Licensing Path**: NCLEX-RN (for USA/Canada) or NMC CBT + OSCE (for UK). You must clear English language requirements (IELTS 7.0+ or OET Grade B).`;
      } else if (userQ.includes("exam") || userQ.includes("neet") || userQ.includes("aiims") || userQ.includes("cet")) {
        specificSection = `### 🎯 Entrance Exam Strategy:
- **Major Exams**: NEET-UG, AIIMS B.Sc Nursing Entrance, PGIMER, and individual State Nursing CETs.
- **High-Yield Focus**: Human Physiology, Cell Biology, Organic Functional Groups, Mechanics, and Basic Clinical Aptitude.
- **Preparation Recommendation**: Dedicate 60% of prep time to solving past 10-year question banks under timed mock test conditions.`;
      } else {
        specificSection = `### 💡 Strategic Action Plan for ${bpTitle}:
1. **Academic Mastery**: Establish conceptual mastery in prerequisite science fundamentals rather than relying on rote memorization.
2. **Clinical Stamina**: Prepare for 1,000+ hours of rotational bedside postings across acute, ICU, and maternity wards.
3. **Regulatory Security**: Always ensure your target college possesses verified recognition from the Indian Nursing Council (INC) or state statutory body.`;
      }

      const replyMarkdown = `Regarding your query about **"${message}"**:

${specificSection}

### 🧭 Next Immediate Action:
- Review the **Roadmap Checkpoints** in your Blueprint to mark off completed milestones.
- Use the **NotebookLM Research Studio** tab to review auto-synthesized flashcards and study notes.

*Ask any follow-up doubt on exam timing, college counseling, or clinical rotations!*`;

      const thought = `1. Evaluated query: "${message}" in context of ${bpTitle}.
2. Assessed prerequisite criteria, clinical training requirements, and licensing standards.
3. Formulated structured response with bulleted strategic insights and immediate actionable takeaways.`;

      return {
        reply: replyMarkdown,
        thoughtProcess: deepThinkingMode ? thought : null,
        suggestedFollowUps: [
          "What are the top entrance exams and cutoffs for this?",
          "How can I prepare for overseas licensing (NCLEX / IELTS)?",
          "What is the day-to-day routine during clinical rotations?"
        ],
        sourceCitations: notebookSources.length > 0 ? [`Source: "${notebookSources[0].title || "Research Notes"}"`] : ["INC Guidelines & Curricular Standards"],
      };
    };

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(getSimulatedMentorReply());
    }

    const sourcesSummary = notebookSources.length > 0
      ? `\n\nUSER'S RESEARCH NOTEBOOK SOURCES (Cite these if relevant, NotebookLM style):\n` +
        notebookSources.map((s: any, idx: number) => `[Source ${idx + 1}: ${s.title}]\n${s.content}\n`).join("\n---\n")
      : "";

    const blueprintContext = currentBlueprint
      ? `\nCURRENT CAREER BLUEPRINT CONTEXT:\n- Title: ${currentBlueprint.title}\n- Archetype: ${currentBlueprint.bio?.archetype}\n- Eligibility: ${JSON.stringify(currentBlueprint.eligibility)}\n- Exams: ${JSON.stringify(currentBlueprint.entranceExams?.map((e: any) => e.name))}\n- Key Milestones: ${JSON.stringify(currentBlueprint.milestones?.map((m: any) => m.phase))}`
      : "";

    const systemPrompt = `You are "Socrates-GPT & NotebookLM Career Intelligence Agent" - a world-class mentor, career counselor, and deep-thinking academic advisor.
You combine:
1. GPT-level high-order strategic thinking, empathy, and practical nuance.
2. NotebookLM-style analytical synthesis and grounded source referencing.
3. Realistic, unfiltered guidance with clear pros, cons, and step-by-step resolution.

Context:
${blueprintContext}
${sourcesSummary}
${focusTopic ? `User is specifically asking about topic: ${focusTopic}` : ""}

Provide your response strictly in JSON format with:
{
  "thoughtProcess": "string (A transparent, deep-thinking step-by-step reasoning breakdown showing how you analyzed the doubt, weighed alternatives, evaluated constraints, and derived recommendations)",
  "reply": "string (Your comprehensive, well-structured, formatted Markdown answer for the user. Be direct, clear, warm, and highly actionable)",
  "suggestedFollowUps": ["string", "string", "string"],
  "sourceCitations": ["string", "string"]
}`;

    try {
      const { text } = await generateContentWithFallback(ai, {
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\nUser Question:\n${message}` }] }
        ],
        responseMimeType: "application/json",
      });

      const cleanedText = text.replace(/```json\n?|\n?```/g, "").trim();
      const parsed = JSON.parse(cleanedText);

      return res.json({
        reply: parsed.reply || text,
        thoughtProcess: deepThinkingMode ? parsed.thoughtProcess : null,
        suggestedFollowUps: parsed.suggestedFollowUps || [
          "What are the top entrance exams for this?",
          "How can I work abroad in this field?",
          "What are the hardest subjects in the syllabus?"
        ],
        sourceCitations: parsed.sourceCitations || [],
      });
    } catch (genError: any) {
      console.warn("API request failed during chat doubt agent, returning resilient simulated response:", genError.message);
      return res.json(getSimulatedMentorReply());
    }
  } catch (error: any) {
    console.error("Error in chat doubt agent endpoint:", error);
    // Even in unexpected top-level failure, return a valid JSON reply so client UI never breaks
    return res.json({
      reply: `I encountered a momentary connection hiccup, but here is the key guidance for **${req.body?.currentBlueprint?.title || "your career plan"}**: verify entrance deadlines early, maintain strong fundamentals in core science/domain subjects, and track weekly milestone progress in your roadmap.`,
      thoughtProcess: "Connection fallback invoked. Provided foundational guidance.",
      suggestedFollowUps: ["What are the eligibility requirements?", "How to prepare for entrance exams?"],
      sourceCitations: ["General Academic Guidelines"]
    });
  }
});

// 3. NotebookLM-Style Studio Synthesis (Study Guides, Briefing Docs, Flashcards, Podcast Script)
app.post("/api/notebook-synthesize", async (req, res) => {
  try {
    const { type, blueprint, notes = [], customTopic } = req.body;
    const ai = getGeminiClient();

    // Default fallback responses
    const getLocalSynthesizedResult = () => {
      if (type === "flashcards") {
        return [
          { front: "What are the core 10+2 subject requirements for B.Sc Nursing in India?", back: "Physics, Chemistry, Biology (PCB) and English with minimum 45-50% aggregate." },
          { front: "What is the primary international licensing exam for USA/Canada registered nurses?", back: "NCLEX-RN (National Council Licensure Examination for Registered Nurses)." },
          { front: "What is the key regulatory authority for nursing education standards in India?", back: "Indian Nursing Council (INC) alongside State Nursing Councils." },
          { front: "What is the typical clinical bedside training hour requirement during B.Sc Nursing?", back: "Minimum 1,200 to 1,500 clinical hours across multi-specialty wards and rotating internship." },
          { front: "What are BLS and ACLS certifications in clinical practice?", back: "Basic Life Support and Advanced Cardiovascular Life Support protocols." }
        ];
      } else if (type === "audio_overview") {
        return {
          title: `Deep Dive Audio Overview: ${blueprint?.title || "B.Sc Nursing"}`,
          hosts: ["Alex (Academic Strategist)", "Maya (Senior Career Mentor)"],
          durationEstimate: "4-5 mins",
          dialogue: [
            { speaker: "Alex", text: `Welcome to today's NotebookLM deep dive. Today we are breaking down the end-to-end game plan for ${blueprint?.title || "this career path"}. Maya, why is this path receiving so much global attention right now?` },
            { speaker: "Maya", text: `Great question, Alex. What makes ${blueprint?.title || "this career"} remarkable is the combination of intense human purpose, high worldwide job security, and international mobility. But as students discover, the transition from entrance exams to real-world clinical or professional mastery requires clear planning.` },
            { speaker: "Alex", text: `Exactly. Looking at our collected notes, Phase 1 is all about entrance clearance and foundational sciences. What is the single biggest trap candidates fall into?` },
            { speaker: "Maya", text: `Rote memorization instead of conceptual mastery. Once you step into hospital wards or skill labs, you are tested on real-time judgment under pressure. That's why building strong fundamentals early makes all the difference.` },
            { speaker: "Alex", text: `And looking ahead to career horizons—specializations like Critical Care, Nurse Practitioners, or overseas licensing via NCLEX-RN open up extraordinary career growth globally.` }
          ]
        };
      } else if (type === "briefing_doc") {
        return `# Executive Briefing Document: ${blueprint?.title || "Career Masterclass"}

## 1. Overview & High-Level Scope
This briefing synthesizes all source documents, regulatory prerequisites, and milestone roadmaps for **${blueprint?.title || "your target field"}**.
- **Duration**: ${blueprint?.summaryCards?.duration || "4 Years"}
- **Global Demand**: ${blueprint?.summaryCards?.globalDemand || "High"}

## 2. Key Synthesis Points from Collected Notes
- **Prerequisites**: Mandatory compliance with high school science combinations.
- **Accreditation**: Ensure the admitting institution holds recognized regulatory approval.
- **Internship**: Rotational postings are essential prior to full state licensing.

## 3. Immediate Action Directives
1. Assemble previous year question papers and start a 6-month revision sprint.
2. Complete verified medical health examinations and organize identity records.
3. Build domain terminology familiarity early using standard reference literature.`;
      } else if (type === "study_guide") {
        return `# Comprehensive Syllabus & Study Guide: ${blueprint?.title || "Career Masterclass"}

## Weekly Sprint Planner
- **Week 1-4**: Foundational Human Physiology & Cellular Sciences.
- **Week 5-8**: Organic Chemistry, Biomolecules & Physical Principles.
- **Week 9-12**: Clinical Case Studies & Problem Solving.
- **Week 13-16**: Full-length mock examinations & timed error analysis.

## High-Yield Topics Checklist
- [ ] Cardiac Cycle, Blood Pressure & ECG interpretation
- [ ] Endocrine hormone feedback loops
- [ ] Immunity mechanisms (Cell-mediated vs Humoral)
- [ ] Stoichiometry and molar concentration formulas
- [ ] Safe drug calculation arithmetic`;
      } else {
        return `# 10-Point FAQ & Mythbuster Sheet: ${blueprint?.title || "Career Masterclass"}

**Q1: Is NEET mandatory for all colleges?**
*A:* For central institutes like AIIMS, JIPMER, and premier medical colleges, NEET or central entrance tests are mandatory. Several states also run individual state CETs.

**Q2: What is the reality of night shifts?**
*A:* Most clinical wards rotate across day, evening, and night shifts. Using strict sleep hygiene and ergonomic footwear is essential.

**Q3: Can I work in the US or UK after graduating?**
*A:* Yes! You need your accredited degree, English language proficiency (IELTS/OET), and the NCLEX-RN or NMC UK test.`;
      }
    };

    if (!ai) {
      return res.json({ result: getLocalSynthesizedResult() });
    }

    const context = `
BLUEPRINT DATA:
${JSON.stringify(blueprint)}

USER NOTES / SOURCES:
${JSON.stringify(notes)}

CUSTOM TOPIC: ${customTopic || "Comprehensive Overview"}
`;

    let prompt = "";
    let isJson = false;

    if (type === "flashcards") {
      isJson = true;
      prompt = `Generate a set of 6-10 high-yield flashcards (question/prompt on the front, clear concise factual answer on the back) based on the career blueprint and notes. Cover prerequisites, exams, key clinical/technical concepts, and career terms. Return as JSON array of objects: [{"front": "...", "back": "..."}].`;
    } else if (type === "audio_overview") {
      isJson = true;
      prompt = `Create an engaging, realistic NotebookLM-style 2-host podcast audio overview script discussing the career blueprint, strategic steps, insider realities, entrance exam secrets, and long-term payoff.
Host 1 is 'Alex' (Inquisitive, analytical host) and Host 2 is 'Maya' (Experienced career counselor and industry mentor).
Return as JSON:
{
  "title": "string",
  "durationEstimate": "string",
  "dialogue": [
    { "speaker": "Alex" | "Maya", "text": "string" }
  ]
}`;
    } else if (type === "briefing_doc") {
      prompt = `Generate an executive, polished NotebookLM-style Briefing Document (in rich Markdown) summarizing the entire blueprint, key statistics, immediate action items, timeline risk factors, and high-impact study materials.`;
    } else if (type === "study_guide") {
      prompt = `Generate an exhaustive, structured Study Guide (in rich Markdown) with a syllabus breakdown, weekly study calendar, high-yield topics checklist, and exam strategy for this career path.`;
    } else if (type === "faq_sheet") {
      prompt = `Generate a detailed 10-point FAQ & Mythbusting sheet (in rich Markdown) addressing the toughest doubts, financial queries, study-life balance questions, and overseas opportunities for this career.`;
    }

    try {
      const { text } = await generateContentWithFallback(ai, {
        contents: `${prompt}\n\nCONTEXT:\n${context}`,
        responseMimeType: isJson ? "application/json" : undefined,
      });

      if (isJson) {
        const cleaned = text.replace(/```json\n?|\n?```/g, "").trim();
        return res.json({ result: JSON.parse(cleaned) });
      }

      return res.json({ result: text });
    } catch (genError: any) {
      console.warn("Fallback to local synthesized result due to API surge:", genError.message);
      return res.json({ result: getLocalSynthesizedResult() });
    }
  } catch (error: any) {
    console.error("Error in notebook synthesize endpoint:", error);
    return res.status(500).json({ error: error.message });
  }
});

// 4. Music Generation with Lyria (Lyria-3-clip-preview for study focus / ambient soundscapes)
app.post("/api/generate-music", async (req, res) => {
  try {
    const { prompt = "Ambient meditative study music with soft binaural beats and gentle piano for deep focus" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(400).json({ error: "Gemini API key is required for AI music generation" });
    }

    console.log("Generating study music with Lyria...");
    const responseStream = await ai.models.generateContentStream({
      model: "lyria-3-clip-preview",
      contents: prompt,
    });

    let audioBase64 = "";
    let lyrics = "";
    let mimeType = "audio/wav";

    for await (const chunk of responseStream) {
      const parts = chunk.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (part.inlineData?.data) {
          if (!audioBase64 && part.inlineData.mimeType) {
            mimeType = part.inlineData.mimeType;
          }
          audioBase64 += part.inlineData.data;
        }
        if (part.text && !lyrics) {
          lyrics = part.text;
        }
      }
    }

    return res.json({
      audioBase64,
      mimeType,
      lyrics
    });
  } catch (error: any) {
    console.error("Error generating music with Lyria:", error);
    return res.status(500).json({ error: error.message || "Failed to generate music" });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PassionPath & NotebookLM Career Studio running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
