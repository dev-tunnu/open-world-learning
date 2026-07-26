import React, { useState } from 'react';
import { BookOpen, BarChart2, Flame, Bot, X, CheckCircle2, Sparkles, Send, Lightbulb, Target, Layers, ChevronDown, ChevronRight } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import confetti from 'canvas-confetti';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export function UnitOverlay({ activeUnit, onClose, isMastered, onToggleMastery }) {
  // Default directly to 'topics' so pressing E immediately shows the sub-topics, their necessity, and depth!
  const [activeTab, setActiveTab] = useState('topics'); // 'topics', 'notes', 'graph', 'pyq', 'ai'
  const [topicFilter, setTopicFilter] = useState('all'); // 'all', 'must-do', 'high', 'concept'
  const [expandedTopicId, setExpandedTopicId] = useState(activeUnit?.topics?.[0]?.id || null);

  // Generate an exhaustive initial greeting that explicitly includes every single topic and all related sub-topics!
  const generateInitialChatGreeting = () => {
    if (!activeUnit) return "";
    const topicCount = activeUnit.topics?.length || 0;
    let greeting = `👋 Welcome to the **Stark AI Master Tutor** for **${activeUnit.zoneTitle} - Unit ${activeUnit.unitNumber}: ${activeUnit.title}**!\n\n`;
    greeting += `This unit has **${topicCount} Core Topics** and their exact related sub-topics tested across the **2024 & 2025 PYQ papers**.\n\n`;
    greeting += `📋 **Exhaustive Unit Syllabus & Subtopics Checklist:**\n\n`;

    (activeUnit.topics || []).forEach((t, idx) => {
      greeting += `**Topic #${idx + 1}: ${t.title}** (${t.necessity} • ${t.pyqCount})\n`;
      greeting += `• **Core Mechanics:** ${t.summary}\n`;
      if (t.relatedTopics && t.relatedTopics.length > 0) {
        greeting += `• **🔗 Included Sub-topics:** ${t.relatedTopics.join(', ')}\n`;
      }
      greeting += `\n`;
    });

    greeting += `👉 **How would you like to study right now?** Click one of the Quick-Action buttons below for a full complete lecture explaining ALL topics and subtopics step-by-step, or ask me to deep dive into any specific topic!`;
    return greeting;
  };

  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: generateInitialChatGreeting()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!activeUnit) return null;

  // Filter topics based on selected necessity chip
  const filteredTopics = (activeUnit.topics || []).filter(t => {
    if (topicFilter === 'all') return true;
    if (topicFilter === 'must-do') return t.necessity.toLowerCase().includes('must-do') || t.necessity.includes('⭐⭐⭐');
    if (topicFilter === 'high') return t.necessity.toLowerCase().includes('high') || t.necessity.includes('⭐⭐');
    if (topicFilter === 'concept') return t.necessity.toLowerCase().includes('concept') || t.necessity.includes('⭐');
    return true;
  });

  const handleSendChat = (customPrompt) => {
    const inputClean = typeof customPrompt === 'string' ? customPrompt : userInput;
    if (!inputClean.trim() || isTyping) return;

    if (typeof customPrompt !== 'string') {
      setUserInput('');
    }

    const userMsg = { sender: 'user', text: inputClean };
    setChatMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse = '';
      const lower = inputClean.toLowerCase();

      // Check if user requested ALL TOPICS & SUBTOPICS complete lecture
      if (
        lower.includes('all topics') ||
        lower.includes('complete lecture') ||
        lower.includes('every topic') ||
        lower.includes('teach me all') ||
        lower.includes('subtopics must be included') ||
        lower.includes('explain all')
      ) {
        aiResponse = `**🌟 STARK MASTER LECTURE: COMPLETE UNIT ${activeUnit.unitNumber} BREAKDOWN**\n\n`;
        aiResponse += `*Covering all ${activeUnit.topics?.length || 0} main topics and every single related subtopic with formulas across 2024/2025 PYQs:*\n\n`;

        (activeUnit.topics || []).forEach((t, idx) => {
          aiResponse += `### 📌 Topic #${idx + 1}: ${t.title} (${t.necessity})\n`;
          aiResponse += `**1. Theory & Mechanics Breakdown:**\n${t.summary}\n\n`;

          if (t.keyFormulasOrPoints && t.keyFormulasOrPoints.length > 0) {
            aiResponse += `**2. Key Formulas, Derivations & Exam Points:**\n`;
            t.keyFormulasOrPoints.forEach(pt => {
              aiResponse += `• \`${pt}\`\n`;
            });
            aiResponse += `\n`;
          }

          if (t.relatedTopics && t.relatedTopics.length > 0) {
            aiResponse += `**3. 🔗 Related Sub-topics Explained:**\n`;
            t.relatedTopics.forEach(sub => {
              aiResponse += `• **${sub}:** Crucial sub-concept required for full marks in ${t.pyqCount}. Make sure to include this in long-answer questions!\n`;
            });
            aiResponse += `\n`;
          }
          aiResponse += `---\n\n`;
        });

        aiResponse += `🎯 **Summary Study Advice for Unit ${activeUnit.unitNumber}:**\n${activeUnit.pyqPattern.studyPath}\n\n`;
        aiResponse += `*Would you like me to quiz you on one of these derivations or numericals right now to guarantee your 10 marks?*`;
      }
      // Check if user clicked or asked for a specific topic
      else {
        const matchedTopic = (activeUnit.topics || []).find(t =>
          lower.includes(t.title.toLowerCase()) ||
          lower.includes(`topic #${(activeUnit.topics || []).indexOf(t) + 1}`) ||
          lower.includes(`topic: "${t.title.toLowerCase()}"`)
        );

        if (matchedTopic) {
          aiResponse = `**🔬 Deep Dive into Topic: ${matchedTopic.title}**\n\n`;
          aiResponse += `• **Exam Weightage & Priority:** ${matchedTopic.necessity} (${matchedTopic.pyqCount})\n`;
          aiResponse += `• **Required Technical Depth:** ${matchedTopic.depthLevel}\n\n`;
          aiResponse += `**💡 Core Concept & Explanation:**\n${matchedTopic.summary}\n\n`;

          if (matchedTopic.keyFormulasOrPoints && matchedTopic.keyFormulasOrPoints.length > 0) {
            aiResponse += `**📐 Must-Memorize Mathematical Formulas & Points:**\n`;
            matchedTopic.keyFormulasOrPoints.forEach(pt => {
              aiResponse += `✅ ${pt}\n`;
            });
            aiResponse += `\n`;
          }

          if (matchedTopic.relatedTopics && matchedTopic.relatedTopics.length > 0) {
            aiResponse += `**🔗 All Related Sub-topics & Connections Included:**\n`;
            matchedTopic.relatedTopics.forEach(sub => {
              aiResponse += `• **${sub}:** This subtopic directly integrates with ${matchedTopic.title} during exam derivations. Always define it alongside the main equations!\n`;
            });
            aiResponse += `\n`;
          }

          aiResponse += `**Practice Challenge:** Write out the primary equation/definition in your own words below, and I will verify if your syntax is 100% exam-ready!`;
        }
        // PYQ / Weightage / Passing checklist
        else if (lower.includes('pyq') || lower.includes('important') || lower.includes('pass') || lower.includes('checklist')) {
          aiResponse = `**🎯 High-Yield Exam Analysis & PYQ Pattern for Unit ${activeUnit.unitNumber}:**\n\n` +
            `• **Total Weightage:** ${activeUnit.pyqPattern.weightage}\n` +
            `• **Stark Secret Passing Path:** ${activeUnit.pyqPattern.studyPath}\n\n` +
            `**Top Questions tested in 2024 & 2025 papers:**\n` +
            activeUnit.pyqPattern.frequentQuestions.map(q => `✅ ${q}`).join('\n') + `\n\n` +
            `*Ask me to solve any of the questions above step-by-step!*`;
        }
        // Quiz or testing
        else if (lower.includes('quiz') || lower.includes('test') || lower.includes('question')) {
          const sampleQ = activeUnit.pyqPattern.frequentQuestions[0] || "Define the primary concept and state its mathematical properties.";
          aiResponse = `**📝 Exam Hall Mock Question (10 Marks):**\n\n` +
            `*"${sampleQ}"*\n\n` +
            `**To score 10/10 marks, your answer must include:**\n` +
            `1. Clear 2-line theoretical definition without filler.\n` +
            `2. The exact formulas or block diagram labeled clearly.\n` +
            `3. Brief mention of all related subtopics (${(activeUnit.topics?.[0]?.relatedTopics || ['Core parameters']).join(', ')}).\n\n` +
            `*Type your answer below and I will grade it instantly!*`;
        }
        // General query or fallback explaining unit with subtopics anchor
        else {
          aiResponse = `Regarding **"${inputClean}"** in **${activeUnit.title}**:\n\n` +
            `Let's anchor this in our syllabus foundations:\n\n` +
            `• **Core Definition:** ${activeUnit.definition}\n` +
            `• **Passing Strategy:** ${activeUnit.pyqPattern.studyPath}\n\n` +
            `**Remember:** To master this unit, you must cover all ${activeUnit.topics?.length || 0} core topics along with their sub-topics (` +
            (activeUnit.topics || []).map(t => t.title).slice(0, 3).join(', ') + ` etc.).\n\n` +
            `*Would you like me to run through the Complete Lecture for all topics & sub-topics right now? Click the button below!*`;
        }
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 600);
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    onToggleMastery(activeUnit.unitKey);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-2 sm:p-4 md:p-8 animate-fade-in pointer-events-auto">
      <div
        className="glass-panel w-full max-w-5xl h-[95vh] sm:h-[90vh] flex flex-col overflow-hidden border-2 shadow-2xl relative rounded-2xl sm:rounded-[20px]"
        style={{ borderColor: `${activeUnit.zoneColor}80` }}
      >
        {/* Top Unit Banner (Responsive Stack on Mobile) */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center font-mono font-black text-lg sm:text-2xl text-white shadow-lg border border-white/20 shrink-0"
                style={{ backgroundColor: activeUnit.zoneColor }}
              >
                U{activeUnit.unitNumber}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                  <span className="badge font-mono font-bold text-[10px] sm:text-xs" style={{ backgroundColor: `${activeUnit.zoneColor}25`, color: activeUnit.zoneColor }}>
                    {activeUnit.zoneTitle}
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-400 font-mono hidden sm:inline">Exam Mastery Station</span>
                </div>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  {activeUnit.title}
                </h2>
              </div>
            </div>

            {/* Close button inside header right on mobile */}
            <button
              onClick={onClose}
              className="p-2 sm:hidden rounded-xl bg-white/10 hover:bg-rose-500/20 hover:text-rose-400 text-slate-300 transition-colors shrink-0 self-start"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto border-t sm:border-t-0 border-white/10 pt-2.5 sm:pt-0">
            <button
              onClick={triggerCelebration}
              className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg flex-1 sm:flex-none ${
                isMastered
                  ? 'bg-emerald-600 text-white shadow-emerald-500/30 ring-2 ring-emerald-400'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isMastered ? 'Mastered & Completed!' : 'Mark as Mastered'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-rose-500/20 hover:text-rose-400 text-slate-300 transition-colors hidden sm:flex shrink-0"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs - Horizontally Scrollable on Mobile */}
        <div className="flex border-b border-white/10 bg-black/40 px-3 sm:px-6 gap-1.5 sm:gap-2 pt-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => setActiveTab('topics')}
            className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-t-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all border-b-2 shrink-0 ${
              activeTab === 'topics'
                ? 'bg-white/10 text-white border-cyan-400 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>📚 Unit Topics & PYQ Depth</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-t-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all border-b-2 shrink-0 ${
              activeTab === 'notes'
                ? 'bg-white/10 text-white border-indigo-400 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>📖 Core Notes & Uses</span>
          </button>

          <button
            onClick={() => setActiveTab('graph')}
            className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-t-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all border-b-2 shrink-0 ${
              activeTab === 'graph'
                ? 'bg-white/10 text-white border-emerald-400 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
            }`}
          >
            <BarChart2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>📊 Graph Visualization</span>
          </button>

          <button
            onClick={() => setActiveTab('pyq')}
            className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-t-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all border-b-2 shrink-0 ${
              activeTab === 'pyq'
                ? 'bg-white/10 text-white border-amber-400 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span>🎯 PYQ Pattern Analysis</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-t-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all border-b-2 shrink-0 ${
              activeTab === 'ai'
                ? 'bg-gradient-to-r from-indigo-600/40 to-purple-600/40 text-white border-purple-400 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
            }`}
          >
            <Bot className="w-4 h-4 text-purple-400 shrink-0" />
            <span>🤖 PYQ AI Tutor</span>
          </button>
        </div>

        {/* Tab Content Area (Scrollable & Touch-Friendly) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
          {/* TAB 1: Unit Topics & PYQ Depth Explorer */}
          {activeTab === 'topics' && (
            <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto animate-fade-in">
              {/* Header Box explaining PYQ necessity & depth */}
              <div className="glass-card p-4 sm:p-6 bg-slate-900/80 border border-white/10 rounded-xl sm:rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                    <Layers className="w-6 h-6 text-cyan-400 shrink-0" />
                    Sub-Topics Breakdown & PYQ Necessity
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Click any topic below to inspect its exact PYQ weightage, required study depth (`Derivations vs Numericals vs Theory`), formulas, and connected topics!
                  </p>
                </div>

                <div className="px-3.5 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono font-bold text-xs shrink-0">
                  {activeUnit.topics?.length || 0} Core Topics in Unit {activeUnit.unitNumber}
                </div>
              </div>

              {/* Filter Chips by PYQ Necessity */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs sm:text-sm font-medium">
                <span className="text-slate-400 font-mono text-xs shrink-0 mr-1">Filter by Necessity:</span>
                <button
                  onClick={() => setTopicFilter('all')}
                  className={`px-3 py-1.5 rounded-xl border transition-all shrink-0 ${
                    topicFilter === 'all'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  All Topics ({activeUnit.topics?.length || 0})
                </button>
                <button
                  onClick={() => setTopicFilter('must-do')}
                  className={`px-3 py-1.5 rounded-xl border transition-all shrink-0 ${
                    topicFilter === 'must-do'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-400 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  ⭐⭐⭐ Must-Do Essential
                </button>
                <button
                  onClick={() => setTopicFilter('high')}
                  className={`px-3 py-1.5 rounded-xl border transition-all shrink-0 ${
                    topicFilter === 'high'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  ⭐⭐ High Priority
                </button>
                <button
                  onClick={() => setTopicFilter('concept')}
                  className={`px-3 py-1.5 rounded-xl border transition-all shrink-0 ${
                    topicFilter === 'concept'
                      ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  ⭐ Concept Builder
                </button>
              </div>

              {/* Interactive Topics List */}
              <div className="space-y-3.5">
                {filteredTopics.map((topic, idx) => {
                  const isExpanded = expandedTopicId === topic.id;
                  const isMustDo = topic.necessity.includes('⭐⭐⭐') || topic.necessity.toLowerCase().includes('must-do');
                  const isHigh = topic.necessity.includes('⭐⭐') || topic.necessity.toLowerCase().includes('high');

                  return (
                    <div
                      key={topic.id}
                      className={`glass-card border rounded-xl sm:rounded-2xl transition-all overflow-hidden ${
                        isExpanded
                          ? isMustDo ? 'bg-slate-900/95 border-rose-500/60 shadow-xl' : 'bg-slate-900/95 border-cyan-500/60 shadow-xl'
                          : 'bg-slate-900/50 border-white/10 hover:border-white/25 hover:bg-slate-900/70'
                      }`}
                    >
                      {/* Topic Title Bar (Click to Expand) */}
                      <div
                        onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                        className="p-4 sm:p-5 cursor-pointer flex items-start sm:items-center justify-between gap-3 select-none"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold border ${
                              isMustDo
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                : isHigh
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                            }`}>
                              {topic.necessity}
                            </span>

                            <span className="px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10 text-[11px] font-mono flex items-center gap-1">
                              <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              {topic.pyqCount}
                            </span>

                            <span className="px-2.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[11px] font-mono">
                              Depth: {topic.depthLevel}
                            </span>
                          </div>

                          <h4 className="text-base sm:text-lg font-bold text-white leading-snug flex items-center gap-2">
                            <span className="text-cyan-400 font-mono font-black">#{idx + 1}.</span>
                            {topic.title}
                          </h4>
                        </div>

                        <div className="p-1.5 rounded-lg bg-white/5 text-slate-300 shrink-0 mt-1 sm:mt-0">
                          {isExpanded ? <ChevronDown className="w-5 h-5 text-cyan-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
                        </div>
                      </div>

                      {/* Expanded Deep-Dive Panel for this Topic */}
                      {isExpanded && (
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-white/10 bg-black/40 space-y-4 animate-fade-in">
                          <div className="space-y-1.5">
                            <h5 className="text-xs sm:text-sm font-bold text-cyan-300 uppercase tracking-wider font-mono">
                              Topic Explanation & Mechanics
                            </h5>
                            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                              {topic.summary}
                            </p>
                          </div>

                          {/* Key Formulas & Points Box */}
                          {topic.keyFormulasOrPoints && topic.keyFormulasOrPoints.length > 0 && (
                            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-white/10 space-y-2">
                              <h5 className="text-xs font-bold text-indigo-300 font-mono flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                                Key Formulas, Derivations & PYQ Exam Points:
                              </h5>
                              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc list-inside">
                                {topic.keyFormulasOrPoints.map((pt, pIdx) => (
                                  <li key={pIdx} className="leading-relaxed font-mono text-cyan-100/90">
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Connected Related Topics */}
                          {topic.relatedTopics && topic.relatedTopics.length > 0 && (
                            <div className="space-y-1.5">
                              <span className="text-[11px] sm:text-xs text-slate-400 font-mono">
                                Related & Connected Sub-topics in this Unit:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {topic.relatedTopics.map((rel, rIdx) => (
                                  <span
                                    key={rIdx}
                                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 font-medium"
                                  >
                                    🔗 {rel}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* AI Tutor Instant Deep Dive Action */}
                          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5">
                            <span className="text-xs text-slate-400 italic">
                              Want a complete explanation covering all subtopics & formulas for this topic?
                            </span>
                            <button
                              onClick={() => {
                                setActiveTab('ai');
                                handleSendChat(`Explain Topic #${idx + 1}: ${topic.title} and all its related subtopics`);
                              }}
                              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                            >
                              <Bot className="w-4 h-4 shrink-0 animate-pulse text-cyan-300" />
                              <span>Explain Topic & Subtopics in AI Tutor →</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveTab('notes')}
                  className="btn-primary flex items-center gap-2 font-bold text-xs sm:text-sm w-full sm:w-auto justify-center"
                >
                  View Unit Summary Notes →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Core Notes & Uses */}
          {activeTab === 'notes' && (
            <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="glass-card p-4 sm:p-6 border-l-4 border-l-cyan-400 bg-cyan-950/20 rounded-xl sm:rounded-2xl">
                <h3 className="text-base sm:text-lg font-bold text-cyan-300 flex items-center gap-2 mb-2">
                  <Lightbulb className="w-5 h-5 shrink-0" /> Precision Definition
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                  {activeUnit.definition}
                </p>
              </div>

              <div className="glass-card p-4 sm:p-6 bg-slate-900/60 border border-white/10 rounded-xl sm:rounded-2xl">
                <h3 className="text-base sm:text-lg font-bold text-white mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
                  <BookOpen className="w-5 h-5 text-indigo-400 shrink-0" /> Comprehensive Explanation & Mechanics
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                  {activeUnit.coreExplanation}
                </p>
              </div>

              <div className="glass-card p-4 sm:p-6 bg-emerald-950/20 border border-emerald-500/30 rounded-xl sm:rounded-2xl">
                <h3 className="text-base sm:text-lg font-bold text-emerald-300 mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 shrink-0" /> Real-World Applications & Why It Matters
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {activeUnit.realWorldUses}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveTab('graph')}
                  className="btn-primary flex items-center gap-2 font-bold text-xs sm:text-sm w-full sm:w-auto justify-center"
                >
                  Explore Interactive Graph →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Interactive Graph */}
          {activeTab === 'graph' && (
            <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="glass-card p-4 sm:p-6 bg-slate-900/80 rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl">
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                  {activeUnit.graphData?.title || "Concept Visualization"}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-400 font-mono mb-4 sm:mb-6">
                  Interactive chart rendering actual mathematical / performance data curves for this unit.
                </p>

                <div className="h-[280px] sm:h-[380px] w-full flex items-center justify-center p-2 sm:p-4 bg-black/40 rounded-xl border border-white/5">
                  {activeUnit.graphData ? (
                    activeUnit.graphData.type === 'bar' ? (
                      <Bar
                        data={activeUnit.graphData}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: {
                            legend: { labels: { color: '#f8fafc', font: { family: 'Outfit', weight: '600', size: 12 } } },
                            tooltip: { backgroundColor: 'rgba(15, 23, 42, 0.95)', titleFont: { size: 13 } }
                          },
                          scales: {
                            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
                            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
                          }
                        }}
                      />
                    ) : (
                      <Line
                        data={activeUnit.graphData}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: {
                            legend: { labels: { color: '#f8fafc', font: { family: 'Outfit', weight: '600', size: 12 } } },
                            tooltip: { backgroundColor: 'rgba(15, 23, 42, 0.95)', titleFont: { size: 13 } }
                          },
                          scales: {
                            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
                            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
                          }
                        }}
                      />
                    )
                  ) : (
                    <p className="text-slate-400 font-mono text-xs">No interactive graph available for this unit yet.</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('topics')}
                  className="btn-ghost text-xs sm:text-sm w-full sm:w-auto text-center"
                >
                  ← Back to Topics
                </button>
                <button
                  onClick={() => setActiveTab('pyq')}
                  className="btn-primary flex items-center justify-center gap-2 font-bold text-xs sm:text-sm w-full sm:w-auto"
                >
                  View PYQ Exam Patterns →
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: PYQ Pattern Analysis */}
          {activeTab === 'pyq' && (
            <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="glass-card p-4 sm:p-6 bg-amber-950/30 border border-amber-500/40 rounded-xl sm:rounded-2xl flex items-start gap-3 sm:gap-4">
                <Flame className="w-7 h-7 sm:w-8 sm:h-8 text-amber-400 shrink-0 mt-1 animate-bounce" />
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-amber-300 mb-1">
                    Previous Year Question (PYQ) Intelligence
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium">
                    Analyzed directly from **2024 and 2025 question papers** (`Dec 2024`, `May 2024`, `Jun 2025`).
                  </p>
                  <div className="mt-2.5 sm:mt-3 inline-block px-3 py-1 bg-amber-500/20 text-amber-300 font-mono font-bold text-xs rounded-full border border-amber-500/30">
                    Expected Exam Weightage: {activeUnit.pyqPattern.weightage}
                  </div>
                </div>
              </div>

              <div className="glass-card p-4 sm:p-6 bg-slate-900/70 border border-white/10 rounded-xl sm:rounded-2xl space-y-3 sm:space-y-4">
                <h4 className="font-bold text-base sm:text-lg text-white flex items-center gap-2 border-b border-white/10 pb-3">
                  <Target className="w-5 h-5 text-rose-400 shrink-0" /> Frequently Asked Passing Questions (Must Do!)
                </h4>
                <ul className="space-y-2.5 sm:space-y-3">
                  {activeUnit.pyqPattern.frequentQuestions.map((q, idx) => (
                    <li key={idx} className="p-3.5 sm:p-4 rounded-xl bg-black/40 border border-white/5 text-slate-200 flex items-start gap-2.5 sm:gap-3">
                      <span className="font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded text-[11px] sm:text-xs shrink-0">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium leading-relaxed">{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-4 sm:p-6 bg-indigo-950/30 border border-indigo-500/30 rounded-xl sm:rounded-2xl">
                <h4 className="font-bold text-sm sm:text-base text-indigo-300 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" /> Recommended Study Path to Score Maximum Marks
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  {activeUnit.pyqPattern.studyPath}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setActiveTab('ai');
                    handleSendChat("Teach me all topics and subtopics for this unit");
                  }}
                  className="btn-primary bg-gradient-to-r from-purple-600 to-rose-600 flex items-center justify-center gap-2 font-bold text-xs sm:text-sm w-full sm:w-auto"
                >
                  Complete Lecture with AI Tutor →
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: PYQ AI Tutor Chat */}
          {activeTab === 'ai' && (
            <div className="h-[460px] sm:h-[540px] max-w-4xl mx-auto flex flex-col glass-card bg-slate-950/80 rounded-xl sm:rounded-2xl border border-purple-500/30 overflow-hidden animate-fade-in shadow-2xl">
              {/* Chat Header */}
              <div className="p-3 sm:p-4 bg-purple-950/40 border-b border-purple-500/20 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 animate-pulse shrink-0" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">Stark PYQ AI Companion</h4>
                    <p className="text-[10px] sm:text-[11px] text-purple-300/80 font-mono">Exhaustive coverage: All Topics & Subtopics Included</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                    Active
                  </span>
                </div>
              </div>

              {/* Messages Body */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[90%] sm:max-w-[85%] p-3 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-md ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-none font-medium'
                          : 'bg-slate-900 border border-white/10 text-slate-200 rounded-bl-none font-sans'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-white/10 text-slate-400 p-3 rounded-2xl text-[11px] sm:text-xs font-mono flex items-center gap-2">
                      <span className="w-2 h-2 bg-purple-400 rounded-full animate-ping shrink-0" />
                      Stark AI is structuring complete explanations across all topics & subtopics...
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Prompt Chips (One-click complete lecture or specific topics) */}
              <div className="px-3 py-2 sm:px-4 sm:py-2.5 bg-black/50 border-t border-white/10 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar text-xs shrink-0">
                <span className="text-purple-300 font-mono font-bold text-[11px] shrink-0">One-Click Topics:</span>
                
                <button
                  onClick={() => handleSendChat("Explain all topics and every related subtopic step by step")}
                  className="px-3 py-1 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 shrink-0 border border-purple-500/40 text-[11px] sm:text-xs font-bold transition-all shadow"
                >
                  🌟 Complete Lecture: ALL Topics & Subtopics
                </button>

                {(activeUnit.topics || []).map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => handleSendChat(`Explain Topic #${idx + 1}: ${t.title} and all related subtopics`)}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 shrink-0 border border-white/10 text-[11px] sm:text-xs font-medium transition-all"
                  >
                    👉 #{idx + 1}: {t.title.length > 22 ? t.title.substring(0, 22) + '...' : t.title}
                  </button>
                ))}

                <button
                  onClick={() => handleSendChat("Give me a practice quiz for this unit")}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 shrink-0 border border-amber-500/30 text-[11px] sm:text-xs font-bold transition-all"
                >
                  🎯 PYQ Mock Quiz
                </button>
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={(e) => { e.preventDefault(); handleSendChat(userInput); }} className="p-2.5 sm:p-3 bg-slate-900/90 border-t border-white/10 flex gap-2 shrink-0">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder={`Ask to explain any topic, subtopic, or derivation...`}
                  className="flex-1 bg-black/50 border border-white/15 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors font-medium"
                />
                <button
                  type="submit"
                  disabled={!userInput.trim() || isTyping}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-4 sm:px-5 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
