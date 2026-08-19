import { CareerBlueprint, NotebookSource, ChatMessage } from '../types';
import { DEFAULT_BSC_NURSING_BLUEPRINT, INITIAL_NOTEBOOK_SOURCES } from '../data/defaultBlueprints';

const STORAGE_KEYS = {
  BLUEPRINT: 'passionpath_current_blueprint',
  SAVED_BLUEPRINTS: 'passionpath_saved_blueprints',
  NOTEBOOK_SOURCES: 'passionpath_notebook_sources',
  CHAT_MESSAGES: 'passionpath_chat_messages',
  COMPLETED_TASKS: 'passionpath_completed_tasks',
};

export function loadCurrentBlueprint(): CareerBlueprint {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BLUEPRINT);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading current blueprint from localStorage:', e);
  }
  return DEFAULT_BSC_NURSING_BLUEPRINT;
}

export function saveCurrentBlueprint(blueprint: CareerBlueprint): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BLUEPRINT, JSON.stringify(blueprint));
    
    // Also save to saved blueprints collection
    const saved = loadSavedBlueprints();
    const existingIdx = saved.findIndex(b => b.title === blueprint.title);
    if (existingIdx >= 0) {
      saved[existingIdx] = blueprint;
    } else {
      saved.unshift(blueprint);
    }
    localStorage.setItem(STORAGE_KEYS.SAVED_BLUEPRINTS, JSON.stringify(saved.slice(0, 10)));
  } catch (e) {
    console.error('Error saving blueprint:', e);
  }
}

export function loadSavedBlueprints(): CareerBlueprint[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_BLUEPRINTS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading saved blueprints:', e);
  }
  return [DEFAULT_BSC_NURSING_BLUEPRINT];
}

export function loadNotebookSources(): NotebookSource[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTEBOOK_SOURCES);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading notebook sources:', e);
  }
  return INITIAL_NOTEBOOK_SOURCES;
}

export function saveNotebookSources(sources: NotebookSource[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTEBOOK_SOURCES, JSON.stringify(sources));
  } catch (e) {
    console.error('Error saving notebook sources:', e);
  }
}

export function loadCompletedTasks(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_TASKS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading completed tasks:', e);
  }
  return {};
}

export function saveCompletedTasks(tasks: Record<string, boolean>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COMPLETED_TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Error saving completed tasks:', e);
  }
}

export function loadChatMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CHAT_MESSAGES);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading chat messages:', e);
  }
  return [
    {
      id: 'welcome-msg',
      role: 'model',
      content: `Hello! I am your **Deep Thinking Career & Passion Mentor Agent** (powered by advanced reasoning & NotebookLM synthesis).

I can answer any doubt about entrance examinations, university prerequisites, difficult syllabus topics, hospital/internship realities, overseas licensing (NCLEX / IELTS / OET), and career ROI.

Ask me any question below, or use the quick doubt shortcuts to begin!`,
      thoughtProcess: `1. Initialized Socrates-GPT & NotebookLM Career Agent.
2. Loaded context for current user passion (B.Sc Nursing & Healthcare Roadmap).
3. Connected with user's research notebook sources and clinical milestones.`,
      suggestedFollowUps: [
        'Is NEET required for B.Sc Nursing in my state?',
        'How does NCLEX-RN work for working in USA/Canada?',
        'What are the toughest subjects in 1st year B.Sc Nursing?',
        'How do I balance 12th board prep with entrance exams?'
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];
}

export function saveChatMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CHAT_MESSAGES, JSON.stringify(messages.slice(-30)));
  } catch (e) {
    console.error('Error saving chat messages:', e);
  }
}
