export interface BioData {
  archetype: string;
  summary: string;
  missionStatement: string;
  coreStrengths: string[];
  idealFor: string;
}

export interface SummaryCards {
  duration: string;
  difficulty: string;
  estimatedCost: string;
  startingSalary: string;
  globalDemand: string;
}

export interface EligibilityData {
  minimumAge: string;
  academicRequirements: string;
  percentageCutoff: string;
  medicalFitness: string;
}

export interface EntranceExam {
  name: string;
  level: string;
  frequency: string;
  pattern: string;
  preparationTimeline: string;
}

export interface MilestonePhase {
  id: string;
  phase: string;
  timeline: string;
  description: string;
  tasks: string[];
  keyOutcome: string;
}

export interface CollegePathway {
  name: string;
  location: string;
  type: string;
  features: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ReadingResource {
  title: string;
  type: string;
  author: string;
}

export interface CareerPathROI {
  role: string;
  startingPay: string;
  midCareerPay: string;
  growth: string;
}

export interface ChallengeTruth {
  challenge: string;
  reality: string;
  strategy: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CareerBlueprint {
  id?: string;
  title: string;
  tagline: string;
  passionInput?: string;
  backgroundInput?: string;
  targetRegion?: string;
  bio: BioData;
  summaryCards: SummaryCards;
  eligibility: EligibilityData;
  entranceExams: EntranceExam[];
  milestones: MilestonePhase[];
  topCollegesAndPathways: CollegePathway[];
  skillsMatrix: SkillCategory[];
  readingAndResources: ReadingResource[];
  careerPathsAndROI: CareerPathROI[];
  challengesAndTruths: ChallengeTruth[];
  faqs: FAQItem[];
  createdAt?: string;
}

export interface NotebookSource {
  id: string;
  title: string;
  content: string;
  type: 'note' | 'syllabus' | 'college_info' | 'agent_answer' | 'exam_prep';
  tags?: string[];
  addedAt: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface AudioDialogueTurn {
  speaker: 'Alex' | 'Maya' | string;
  text: string;
}

export interface AudioOverviewData {
  title: string;
  durationEstimate: string;
  hosts?: string[];
  dialogue: AudioDialogueTurn[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  thoughtProcess?: string | null;
  suggestedFollowUps?: string[];
  sourceCitations?: string[];
  timestamp: string;
}

export interface UserProfile {
  name: string;
  email: string;
  joinedAt: string;
}

export type ActiveTab = 'blueprint' | 'agent' | 'notebook' | 'readiness' | 'milestones' | 'philosophy';
