import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { BlueprintView } from './components/BlueprintView';
import { DoubtAgentChat } from './components/DoubtAgentChat';
import { NotebookStudio } from './components/NotebookStudio';
import { ReadinessCalculator } from './components/ReadinessCalculator';
import { MilestoneMeterAndReminders } from './components/MilestoneMeterAndReminders';
import { EducationPassionSkillsSection } from './components/EducationPassionSkillsSection';
import { BlueprintGeneratorModal } from './components/BlueprintGeneratorModal';
import { PreLoginGate, UserProfile } from './components/PreLoginGate';
import { GlowingCursor } from './components/GlowingCursor';
import { ThreeDBackground } from './components/ThreeDBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { 
  CareerBlueprint, 
  ActiveTab, 
  NotebookSource, 
  ChatMessage 
} from './types';
import { 
  loadCurrentBlueprint, 
  saveCurrentBlueprint, 
  loadSavedBlueprints, 
  loadNotebookSources, 
  saveNotebookSources, 
  loadCompletedTasks, 
  saveCompletedTasks, 
  loadChatMessages, 
  saveChatMessages 
} from './utils/storage';

export default function App() {
  // 1. Pre-Login Profile State
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('passionpath_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error reading user profile', e);
      }
    }
    return null;
  });

  // 2. Core Navigation & Workspace State
  const [activeTab, setActiveTab] = useState<ActiveTab>('blueprint');
  const [currentBlueprint, setCurrentBlueprint] = useState<CareerBlueprint>(() => loadCurrentBlueprint());
  const [savedBlueprints, setSavedBlueprints] = useState<CareerBlueprint[]>(() => loadSavedBlueprints());
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() => loadCompletedTasks());
  const [notebookSources, setNotebookSources] = useState<NotebookSource[]>(() => loadNotebookSources());
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => loadChatMessages());
  
  // 3. Modals & Presets
  const [isGeneratorModalOpen, setIsGeneratorModalOpen] = useState(false);
  const [presetAgentQuestion, setPresetAgentQuestion] = useState<string | null>(null);

  // Sync state to local storage
  useEffect(() => {
    saveCurrentBlueprint(currentBlueprint);
  }, [currentBlueprint]);

  useEffect(() => {
    saveNotebookSources(notebookSources);
  }, [notebookSources]);

  useEffect(() => {
    saveCompletedTasks(completedTasks);
  }, [completedTasks]);

  useEffect(() => {
    saveChatMessages(chatMessages);
  }, [chatMessages]);

  // Compute total tasks in current blueprint
  let totalTasksCount = 0;
  currentBlueprint.milestones.forEach((m) => {
    totalTasksCount += m.tasks.length;
  });
  const completedTasksCount = Object.values(completedTasks).filter(Boolean).length;

  // Toggle task checkbox
  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const updated = { ...prev, [taskId]: !prev[taskId] };
      return updated;
    });
  };

  // Add source to Notebook
  const handleAddSource = (sourceData: Omit<NotebookSource, 'id' | 'addedAt'>) => {
    const newSource: NotebookSource = {
      ...sourceData,
      id: `src-${Date.now()}`,
      addedAt: new Date().toISOString().split('T')[0]
    };
    setNotebookSources((prev) => [newSource, ...prev]);
  };

  // Simple add note helper from Blueprint/Agent
  const handleAddNoteToNotebook = (title: string, content: string, type: NotebookSource['type'] = 'note') => {
    handleAddSource({
      title,
      content,
      type,
      tags: ['blueprint-insight']
    });
  };

  // Delete source
  const handleDeleteSource = (id: string) => {
    setNotebookSources((prev) => prev.filter((s) => s.id !== id));
  };

  // Switch blueprint
  const handleSelectBlueprint = (bp: CareerBlueprint) => {
    setCurrentBlueprint(bp);
  };

  // When a new blueprint is generated
  const handleBlueprintGenerated = (bp: CareerBlueprint) => {
    setCurrentBlueprint(bp);
    setSavedBlueprints((prev) => [bp, ...prev.filter(b => b.title !== bp.title)]);
    // Add default notebook source for new blueprint
    handleAddSource({
      title: `Generated Blueprint: ${bp.title}`,
      content: `${bp.bio.summary}\n\nKey Milestones:\n${bp.milestones.map(m => `- ${m.phase}: ${m.keyOutcome}`).join('\n')}`,
      type: 'syllabus',
      tags: ['blueprint', 'auto-generated']
    });
    setActiveTab('blueprint');
  };

  // Jump from Blueprint/Scorecard to AI Agent with topic
  const handleOpenAgentWithTopic = (topic: string) => {
    setPresetAgentQuestion(`Can you explain in detail and give actionable advice for: "${topic}" regarding ${currentBlueprint.title}?`);
    setActiveTab('agent');
  };

  // Send message to Doubt Agent
  const handleSendMessage = async (text: string, deepThinking: boolean) => {
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...chatMessages, userMsg];
    setChatMessages(newHistory);

    try {
      const response = await fetch('/api/chat-doubt-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: newHistory.map(m => ({ role: m.role, content: m.content })),
          currentBlueprint,
          notebookSources,
          deepThinkingMode: deepThinking
        })
      });

      const data = await response.json();
      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        content: data.reply || 'Here is the strategic analysis for your query.',
        thoughtProcess: data.thoughtProcess,
        suggestedFollowUps: data.suggestedFollowUps,
        sourceCitations: data.sourceCitations,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages((prev) => [...prev, modelMsg]);
    } catch (e: any) {
      console.error('Error sending message to doubt agent:', e);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `I encountered an issue processing that query: ${e.message}. For **${currentBlueprint.title}**, focus on maintaining strong concept clarity in core science/domain subjects and following council application deadlines.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'model',
        content: `Chat history refreshed. I am ready to clear any doubt for **${currentBlueprint.title}**, admissions, syllabus, or career pathways!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Switch User Profile
  const handleSwitchUser = () => {
    localStorage.removeItem('passionpath_user_profile');
    setUserProfile(null);
  };

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* 1. Pre-Login System (asks Name & Email only with 7s Welcome Fanfare) */}
      {!userProfile && (
        <PreLoginGate
          onLoginComplete={(profile) => {
            setUserProfile(profile);
          }}
        />
      )}

      {/* 2. Aurora Sliding Glowing Cursor */}
      <GlowingCursor />

      {/* 3. 3D Background Perspective & Scroll-Down Animation Canvas */}
      <ThreeDBackground />

      {/* 4. Top Glowing Scroll Progress & 3D Scroll-Down Prompter */}
      <ScrollProgress />

      {/* 5. Glass Navigation Header with 7-Second Welcome Song Trigger */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentBlueprint={currentBlueprint}
        savedBlueprints={savedBlueprints}
        onSelectBlueprint={handleSelectBlueprint}
        onOpenNewBlueprintModal={() => setIsGeneratorModalOpen(true)}
        completedTasksCount={completedTasksCount}
        totalTasksCount={totalTasksCount}
        userProfile={userProfile}
        onSwitchUser={handleSwitchUser}
      />

      {/* 6. Main Content Area with Smooth Motion Transitions */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: CAREER BLUEPRINT */}
          {activeTab === 'blueprint' && (
            <motion.div
              key="tab-blueprint"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <BlueprintView
                blueprint={currentBlueprint}
                completedTasks={completedTasks}
                onToggleTask={handleToggleTask}
                onOpenAgentWithTopic={handleOpenAgentWithTopic}
                onAddNoteToNotebook={handleAddNoteToNotebook}
              />
            </motion.div>
          )}

          {/* TAB 2: MILESTONE METER & REMINDERS */}
          {activeTab === 'milestones' && (
            <motion.div
              key="tab-milestones"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <MilestoneMeterAndReminders
                blueprint={currentBlueprint}
                completedTasks={completedTasks}
                onToggleTask={handleToggleTask}
              />
            </motion.div>
          )}

          {/* TAB 3: PHILOSOPHY - EDUCATION, PASSIONS & SKILLS */}
          {activeTab === 'philosophy' && (
            <motion.div
              key="tab-philosophy"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <EducationPassionSkillsSection
                onExplorePassionClick={() => setIsGeneratorModalOpen(true)}
              />
            </motion.div>
          )}

          {/* TAB 4: AI DOUBT MENTOR */}
          {activeTab === 'agent' && (
            <motion.div
              key="tab-agent"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <DoubtAgentChat
                messages={chatMessages}
                onSendMessage={handleSendMessage}
                onClearChat={handleClearChat}
                currentBlueprint={currentBlueprint}
                notebookSources={notebookSources}
                onAddNoteToNotebook={handleAddNoteToNotebook}
                presetQuestion={presetAgentQuestion}
                onClearPresetQuestion={() => setPresetAgentQuestion(null)}
              />
            </motion.div>
          )}

          {/* TAB 5: NOTEBOOKLM STUDIO */}
          {activeTab === 'notebook' && (
            <motion.div
              key="tab-notebook"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <NotebookStudio
                sources={notebookSources}
                onAddSource={handleAddSource}
                onDeleteSource={handleDeleteSource}
                currentBlueprint={currentBlueprint}
                onOpenAgentWithTopic={handleOpenAgentWithTopic}
              />
            </motion.div>
          )}

          {/* TAB 6: READINESS CHECK */}
          {activeTab === 'readiness' && (
            <motion.div
              key="tab-readiness"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <ReadinessCalculator
                currentBlueprint={currentBlueprint}
                onOpenAgentWithTopic={handleOpenAgentWithTopic}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 7. Generator Modal for Custom Passions */}
      <BlueprintGeneratorModal
        isOpen={isGeneratorModalOpen}
        onClose={() => setIsGeneratorModalOpen(false)}
        onBlueprintGenerated={handleBlueprintGenerated}
      />

    </div>
  );
}
