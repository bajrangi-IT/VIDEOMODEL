'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Project,
  VideoMode,
  VisualStyle,
  AspectRatio,
  DifficultyLevel,
  VoiceTone,
  NarrationEngine
} from '@/types';
import { MOCK_SVG_DIAGRAMS } from '@/data/mockSvgDiagrams';
import {
  Upload,
  FileText,
  Sparkles,
  Video,
  Layers,
  HelpCircle,
  CheckCircle2,
  RefreshCw,
  Wand2,
  Sliders,
  Volume2,
  Image as ImageIcon,
  ArrowRight
} from 'lucide-react';

export default function CreateLessonPage() {
  const router = useRouter();
  const { addProject, currentUser } = useApp();

  const [inputTab, setInputTab] = useState<'pdf' | 'pptx' | 'notes' | 'topic' | 'youtube'>('pdf');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>('Chapter_4_Cellular_Bioenergetics.pdf');
  const [notesText, setNotesText] = useState<string>(
    'The Calvin cycle uses ATP and NADPH from light reactions to convert carbon dioxide into G3P carbohydrates. This process takes place in the aqueous stroma of plant chloroplasts.'
  );
  const [topicPrompt, setTopicPrompt] = useState<string>('How Solar Systems Form from Nebulae & Accretion Disks');
  const [youtubePrompt, setYoutubePrompt] = useState<string>(
    'Create an engaging Kurzgesagt-style explainer on how CRISPR-Cas9 genetic editing works at the molecular level for high school biology.'
  );

  // Comprehensive Form Fields (Section 2 requirement)
  const [title, setTitle] = useState<string>('Cellular Bioenergetics: Light & Dark Reactions');
  const [subject, setSubject] = useState<string>('Biology & Environmental Science');
  const [chapterTitle, setChapterTitle] = useState<string>('Chapter 4: Energy Transformations');
  const [gradeLevel, setGradeLevel] = useState<string>('High School / AP Biology');
  const [learningObjectives, setLearningObjectives] = useState<string>(
    '1. Explain how chlorophyll pigments absorb sunlight photons.\n2. Write out and balance the photosynthesis equation.\n3. Distinguish between thylakoid light reactions and the Calvin cycle.'
  );
  const [preferredLanguage, setPreferredLanguage] = useState<string>('English');
  const [duration, setDuration] = useState<string>('3 minutes');
  const [narrationVoice, setNarrationVoice] = useState<string>('Sarah (Friendly Teacher - XTTS v2)');
  const [narrationTone, setNarrationTone] = useState<VoiceTone>('Friendly teacher');
  const [narrationEngine, setNarrationEngine] = useState<NarrationEngine>('XTTS v2');
  const [videoStyle, setVideoStyle] = useState<VisualStyle>('Realistic cinematic style');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [difficultyLevel, setDifficultyLevel] = useState<DifficultyLevel>('Intermediate');
  const [videoMode, setVideoMode] = useState<VideoMode>('Education Mode');

  // Generation progress state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genStep, setGenStep] = useState<number>(0);
  const [genMessage, setGenMessage] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
      setTitle(`${e.target.files[0].name.replace(/\.[^/.]+$/, '')} - Animated Lesson`);
    }
  };

  const handleGenerateLesson = () => {
    setIsGenerating(true);
    setGenStep(1);
    setGenMessage('Qwen 3 reading uploaded document / notes text...');

    setTimeout(() => {
      setGenStep(2);
      setGenMessage('Extracting topic summary, definitions & 3-chapter structure...');
    }, 1200);

    setTimeout(() => {
      setGenStep(3);
      setGenMessage('Synthesizing 10-column editable lesson plan & storyboard scenes...');
    }, 2400);

    setTimeout(() => {
      setGenStep(4);
      setGenMessage(`Preparing FLUX Dev visual prompts for ${videoStyle}...`);
    }, 3600);

    setTimeout(() => {
      // Create new Project object
      const newProjId = `proj-${Date.now()}`;
      const objsList = learningObjectives.split('\n').map((o) => o.replace(/^\d+\.\s*/, ''));

      const newProj: Project = {
        id: newProjId,
        title: title || 'New AI Educational Video Lesson',
        subject: subject || 'Science & Technology',
        chapterTitle: chapterTitle || 'Chapter 1: Foundations',
        gradeLevel: gradeLevel || 'High School',
        learningObjectives: objsList,
        preferredLanguage: preferredLanguage || 'English',
        duration: duration || '3 minutes',
        narrationVoice: narrationVoice,
        narrationTone: narrationTone,
        narrationEngine: narrationEngine,
        videoStyle: videoStyle,
        aspectRatio: aspectRatio,
        difficultyLevel: difficultyLevel,
        videoMode: videoMode,
        status: 'Draft',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        thumbnailUrl:
          'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80',
        totalDurationSeconds: 180,
        progressPercent: 100,
        subtitlesSrt: `1\n00:00:01,000 --> 00:00:06,500\nWelcome to ${title}! Let's explore the key concepts of ${subject}.`,
        subtitlesVtt: `WEBVTT\n\n00:01.000 --> 00:06.500\nWelcome to ${title}! Let's explore the key concepts of ${subject}.`,
        lessonPlan: {
          topicSummary: `A comprehensive AI-generated educational lesson video covering ${title} for ${gradeLevel} students using ${videoStyle} visuals.`,
          keyConcepts: [
            'Core Theoretical Foundation',
            'Mathematical & Scientific Equation',
            'Real-World Application & Ecological Impact',
            'Summary & Revision Checkpoint'
          ],
          importantDefinitions: [
            {
              term: 'Primary Reactant',
              definition: 'The fundamental substance required to initiate the transformation.'
            },
            {
              term: 'Equilibrium State',
              definition: 'A balanced condition where reactants and products form at equal rates.'
            }
          ],
          learningObjectives: objsList,
          chapterBreakdown: [
            {
              chapter: '1. Introduction to Topic',
              summary: 'Establishing the core phenomenon and historical context.',
              estimatedMinutes: 1
            },
            {
              chapter: '2. Step-by-Step Breakdown',
              summary: 'Detailed visual explanation with formulas and diagrams.',
              estimatedMinutes: 1.5
            },
            {
              chapter: '3. Interactive Assessment',
              summary: 'Reviewing key concepts and testing understanding.',
              estimatedMinutes: 0.5
            }
          ],
          suggestedLessonStructure:
            'Hook with cinematic opening -> Present core definitions -> Explain chemical/mathematical mechanism -> Interactive quiz checkpoint.',
          scriptForNarration: `Welcome to ${title}! Have you ever wondered how this incredible process works? Let's explore step by step using clear visual diagrams.`,
          revisionNotes: `• Essential equation & definition for ${title}.
• Remember: ${objsList[0] || 'Key principle 1'}.
• Review interactive quiz questions before your next test.`,
          importantFormulas: [
            'E = mc² (Relativistic Energy Equivalent)',
            '6 CO₂ + 6 H₂O + hν → C₆H₁₂O₆ + 6 O₂'
          ],
          scenes: [
            {
              id: 'scene-new-1',
              sceneNumber: 1,
              title: 'Introduction & Core Phenomena',
              duration: 45,
              narrationScript: `Welcome to ${title}! Let's examine why this topic is so critical in ${subject}.`,
              visualDescription: `High-resolution ${videoStyle} overview of the core subject area with clear labels.`,
              onScreenText: title.toUpperCase(),
              diagramRequirement: true,
              animationPrompt: `Educational ${videoStyle} illustration of ${title}, crisp lighting, 4K resolution.`,
              subtitleText: `Welcome to ${title}! Let's examine why this topic is critical.`,
              quizTrigger: false,
              visualStyle: videoStyle,
              imageUrl:
                'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80',
              status: 'Ready',
              frames: [
                {
                  frameIndex: 1,
                  timestamp: 5,
                  title: '1. Topic Foundation',
                  caption: `Introducing ${title} for ${gradeLevel} learners.`,
                  diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
                  formulaText: 'Key Concept Overview',
                  highlightKeyword: title.split(' ')[0]
                }
              ]
            },
            {
              id: 'scene-new-2',
              sceneNumber: 2,
              title: 'Detailed Visual Diagram & Explanation',
              duration: 60,
              narrationScript:
                'Now let’s look inside the mechanism. Notice how each component interacts to produce the desired outcome.',
              visualDescription: 'Cross-section animated diagram with arrows showing energy and matter flow.',
              onScreenText: 'STEP-BY-STEP PROCESS BREAKDOWN',
              diagramRequirement: true,
              animationPrompt: `3D scientific animation of internal structure for ${title}, FLUX Dev style.`,
              subtitleText: 'Notice how each component interacts to produce the desired outcome.',
              quizTrigger: true,
              visualStyle: videoStyle,
              imageUrl:
                'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=800&auto=format&fit=crop&q=80',
              status: 'Ready',
              frames: [
                {
                  frameIndex: 2,
                  timestamp: 50,
                  title: '2. Structural Breakdown',
                  caption: 'Magnifying the internal structure to reveal key working components.',
                  diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
                  formulaText: 'Structural Equilibrium',
                  highlightKeyword: 'Mechanism'
                }
              ]
            },
            {
              id: 'scene-new-3',
              sceneNumber: 3,
              title: 'Formula & Real-World Application',
              duration: 60,
              narrationScript:
                'Understanding the underlying mathematical or chemical formula allows us to predict results with precision.',
              visualDescription: 'Whiteboard formula calculation accompanied by a real-world application montage.',
              onScreenText: 'EQUATION & APPLIED SIGNIFICANCE',
              diagramRequirement: true,
              animationPrompt: 'Whiteboard educational formula animation transforming into a real-world example.',
              subtitleText: 'Understanding the formula allows us to predict results with precision.',
              quizTrigger: true,
              visualStyle: videoStyle,
              imageUrl:
                'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80',
              status: 'Ready',
              frames: [
                {
                  frameIndex: 3,
                  timestamp: 110,
                  title: '3. Equation Synthesis',
                  caption: 'Connecting theoretical formulas directly to observable physical phenomena.',
                  diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
                  formulaText: 'Applied Prediction Formula',
                  highlightKeyword: 'Application'
                }
              ]
            }
          ],
          quizzes: [
            {
              id: 'quiz-new-1',
              sceneNumber: 2,
              timestamp: 55,
              type: 'multiple-choice',
              question: `What is the primary objective of ${title}?`,
              options: [
                'To convert raw inputs into structured energy or information',
                'To increase entropy indefinitely',
                'To freeze molecular motion',
                'To bypass conservation laws'
              ],
              correctAnswer: 'To convert raw inputs into structured energy or information',
              explanation: `In ${subject}, ${title} governs structured transformations of energy and matter.`,
              points: 10
            }
          ]
        }
      };

      addProject(newProj);
      setIsGenerating(false);
      router.push(`/project/${newProjId}`);
    }, 4800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-brand-600/20 text-brand-400 border border-brand-500/30 rounded-full">
              Content Input Module
            </span>
            <span className="text-xs text-slate-400">
              Supports PDF • PowerPoint PPTX • DOCX • Notes • YouTube Prompt
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Create AI Educational Video Lesson
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Upload learning material or enter a topic. EduMotion AI will generate a complete lesson plan, storyboard, visual diagrams, voiceover &amp; quizzes.
          </p>
        </div>

        <button
          onClick={handleGenerateLesson}
          disabled={isGenerating}
          className="px-6 py-3.5 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-brand-500/30 flex items-center space-x-2 transition-all shrink-0 disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate AI Lesson Plan &amp; Storyboard</span>
        </button>
      </div>

      {/* STEP 1: CONTENT INPUT METHODS (TABS) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Step 1: Choose Content Input Source
        </h3>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'pdf', label: '1. Upload PDF Document', icon: Upload },
            { id: 'pptx', label: '2. PowerPoint PPTX Slides', icon: Layers },
            { id: 'notes', label: '3. Paste Notes / DOCX Text', icon: FileText },
            { id: 'topic', label: '4. Enter Topic Manually', icon: Wand2 },
            { id: 'youtube', label: '5. YouTube Explainer Prompt', icon: Video }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = inputTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setInputTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Source Area */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
          {inputTab === 'pdf' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-700 hover:border-brand-500 rounded-2xl p-8 text-center bg-slate-950/40 transition-colors">
                <Upload className="w-10 h-10 text-brand-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-white">
                  Drag and drop your PDF textbook chapter or notes here
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Supports up to 50 MB PDFs. EduMotion AI will parse text, diagrams, and formulas.
                </p>
                <label className="mt-4 inline-block px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl cursor-pointer shadow-lg">
                  <span>Browse PDF Files</span>
                  <input type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                </label>
              </div>

              {uploadedFileName && (
                <div className="p-4 rounded-xl bg-slate-950 border border-brand-500/40 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-brand-400" />
                    <div>
                      <div className="text-xs font-bold text-white">{uploadedFileName}</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">
                        Ready for Qwen 3 Extraction • 14 pages detected
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2.4 MB</span>
                </div>
              )}
            </div>
          )}

          {inputTab === 'pptx' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-700 hover:border-purple-500 rounded-2xl p-8 text-center bg-slate-950/40 transition-colors">
                <Layers className="w-10 h-10 text-purple-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-white">
                  Upload PowerPoint (.PPTX / .PPT) presentation slides
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  We automatically convert every slide into a storyboard scene with voiceover narration.
                </p>
                <label className="mt-4 inline-block px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl cursor-pointer shadow-lg">
                  <span>Select PowerPoint File</span>
                  <input
                    type="file"
                    accept=".pptx,.ppt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {inputTab === 'notes' && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Paste Plain Text, Lesson Notes, or DOCX Document Content
              </label>
              <textarea
                rows={6}
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Paste your classroom notes, syllabus, or lecture transcript here..."
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-4 text-xs text-white leading-relaxed focus:ring-1 focus:ring-brand-500"
              />
            </div>
          )}

          {inputTab === 'topic' && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Enter Educational Topic &amp; Key Concepts
              </label>
              <input
                type="text"
                value={topicPrompt}
                onChange={(e) => setTopicPrompt(e.target.value)}
                placeholder="e.g. How Photosynthesis Works in Plants or The Principles of Quantum Superposition"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm font-bold text-white focus:ring-1 focus:ring-brand-500"
              />
            </div>
          )}

          {inputTab === 'youtube' && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                YouTube-Style Educational Video Prompt
              </label>
              <textarea
                rows={4}
                value={youtubePrompt}
                onChange={(e) => setYoutubePrompt(e.target.value)}
                placeholder="e.g. Create an engaging Kurzgesagt-style explainer on how CRISPR works for high school biology..."
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-4 text-xs text-white leading-relaxed focus:ring-1 focus:ring-brand-500"
              />
            </div>
          )}
        </div>
      </div>

      {/* STEP 2: PROJECT CONFIGURATION FORM (Section 2 Form Fields requirement) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Step 2: Project Metadata &amp; Lesson Settings
        </h3>

        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Project Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Project Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Subject / Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Subject / Category
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="Biology & Environmental Science">Biology &amp; Environmental Science</option>
              <option value="Physics & Astronomy">Physics &amp; Astronomy</option>
              <option value="Mathematics & Statistics">Mathematics &amp; Statistics</option>
              <option value="Computer Science & AI">Computer Science &amp; AI</option>
              <option value="History & Social Studies">History &amp; Social Studies</option>
              <option value="Chemistry">Chemistry</option>
            </select>
          </div>

          {/* Chapter / Topic Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Chapter / Topic Title
            </label>
            <input
              type="text"
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Target Audience / Grade Level */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Audience / Grade Level
            </label>
            <select
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="Elementary School">Elementary School (Grades 1-5)</option>
              <option value="Middle School">Middle School (Grades 6-8)</option>
              <option value="High School">High School (Grades 9-12)</option>
              <option value="Undergraduate / Technical">Undergraduate / Technical College</option>
              <option value="Professional / Coaching">Professional / Coaching Institute</option>
            </select>
          </div>

          {/* Preferred Language */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Preferred Language
            </label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish (Español)</option>
              <option value="French">French (Français)</option>
              <option value="Hindi">Hindi (हिन्दी)</option>
              <option value="Mandarin">Mandarin Chinese (中文)</option>
              <option value="German">German (Deutsch)</option>
            </select>
          </div>

          {/* Video Duration */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Video Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="30 seconds">30 Seconds (Quick Short / Reel)</option>
              <option value="1 minute">1 Minute (Concise Summary)</option>
              <option value="3 minutes">3 Minutes (Standard Explainer Lesson)</option>
              <option value="5 minutes">5 Minutes (Comprehensive Classroom Video)</option>
              <option value="10 minutes">10 Minutes (Full Academic Lecture)</option>
            </select>
          </div>

          {/* Learning Objectives */}
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Learning Objectives (One per line)
            </label>
            <textarea
              rows={2}
              value={learningObjectives}
              onChange={(e) => setLearningObjectives(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:ring-1 focus:ring-brand-500"
            />
          </div>
        </div>
      </div>

      {/* STEP 3: VISUAL STYLE, VOICE & ASPECT RATIO */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Step 3: Visual Style, Voiceover &amp; Aspect Ratio
        </h3>

        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Visual Style */}
          <div>
            <label className="block text-xs font-semibold text-purple-300 mb-1">
              Video &amp; Diagram Style
            </label>
            <select
              value={videoStyle}
              onChange={(e) => setVideoStyle(e.target.value as VisualStyle)}
              className="w-full bg-slate-950 border border-purple-500/50 rounded-xl px-3 py-2 text-xs font-bold text-white focus:ring-1 focus:ring-purple-500"
            >
              <option value="Educational whiteboard">Educational Whiteboard (Hand-drawn)</option>
              <option value="Animated infographic">Animated Infographic (2D Motion)</option>
              <option value="2D explainer animation">2D Explainer Animation</option>
              <option value="Realistic cinematic style">Realistic Cinematic Style</option>
              <option value="Cartoon/child-friendly style">Cartoon / Child-Friendly Style</option>
              <option value="Scientific diagram style">Scientific Diagram Style</option>
              <option value="Historical/documentary style">Historical / Documentary Style</option>
            </select>
          </div>

          {/* Narration Voice */}
          <div>
            <label className="block text-xs font-semibold text-emerald-300 mb-1">
              Narration Voice &amp; Tone
            </label>
            <select
              value={narrationTone}
              onChange={(e) => {
                const tone = e.target.value as VoiceTone;
                setNarrationTone(tone);
                if (tone === 'Friendly teacher') setNarrationVoice('Sarah (Friendly Teacher - XTTS v2)');
                else if (tone === 'Professional instructor')
                  setNarrationVoice('David (Professional Instructor - XTTS v2)');
                else if (tone === 'Energetic presenter')
                  setNarrationVoice('Michael (Energetic Presenter - Piper TTS)');
                else if (tone === 'Calm narrator') setNarrationVoice('Emma (Calm Narrator - XTTS v2)');
                else setNarrationVoice('Lily (Child-Friendly - Kokoro TTS)');
              }}
              className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-3 py-2 text-xs font-bold text-white focus:ring-1 focus:ring-emerald-500"
            >
              <option value="Friendly teacher">Sarah (Friendly Teacher - XTTS v2)</option>
              <option value="Professional instructor">David (Professional Instructor - XTTS v2)</option>
              <option value="Energetic presenter">Michael (Energetic Presenter - Piper TTS)</option>
              <option value="Calm narrator">Emma (Calm Narrator - XTTS v2)</option>
              <option value="Child-friendly voice">Lily (Child-Friendly Voice - Kokoro TTS)</option>
            </select>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Aspect Ratio</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="16:9">16:9 (Desktop / YouTube Widescreen)</option>
              <option value="9:16">9:16 (Shorts / Reels / TikTok Vertical)</option>
              <option value="1:1">1:1 (Social Media Square)</option>
            </select>
          </div>

          {/* Difficulty Level */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Difficulty Level
            </label>
            <select
              value={difficultyLevel}
              onChange={(e) => setDifficultyLevel(e.target.value as DifficultyLevel)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
            >
              <option value="Beginner">Beginner (Foundational Concepts)</option>
              <option value="Intermediate">Intermediate (Standard Curriculum)</option>
              <option value="Advanced">Advanced (Deep Technical Formulas)</option>
            </select>
          </div>
        </div>
      </div>

      {/* STEP 4: VIDEO GENERATION MODE SELECTOR (Section 6 requirement) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Step 4: Select Video Generation Mode &amp; AI Engine
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              mode: 'Fast Mode' as VideoMode,
              model: 'LTX Video',
              speed: '~15-30s Render',
              desc: 'Best for short educational videos, revision summaries, and low-cost fast generation.',
              badgeColor: 'border-amber-500/50 bg-amber-500/10 text-amber-400'
            },
            {
              mode: 'Education Mode' as VideoMode,
              model: 'CogVideoX Engine',
              speed: '~60s Balanced',
              desc: 'Best for standard educational lessons, whiteboard tutorials, and visual explanations.',
              badgeColor: 'border-brand-500 bg-brand-500/10 text-brand-400',
              recommended: true
            },
            {
              mode: 'Cinematic Mode' as VideoMode,
              model: 'Wan 2.2 Cinematic',
              speed: '~90s Premium',
              desc: 'Best for high-quality course content, marketing explainers, and detailed animated scenes.',
              badgeColor: 'border-purple-500/50 bg-purple-500/10 text-purple-400'
            }
          ].map((m) => {
            const isSelected = videoMode === m.mode;
            return (
              <div
                key={m.mode}
                onClick={() => setVideoMode(m.mode)}
                className={`p-5 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between relative ${
                  isSelected
                    ? 'bg-slate-900 border-brand-500 shadow-2xl shadow-brand-500/20 scale-[1.02]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
                }`}
              >
                {m.recommended && (
                  <span className="absolute -top-3 right-5 px-3 py-0.5 bg-brand-600 text-white text-[10px] font-bold rounded-full uppercase">
                    Recommended
                  </span>
                )}
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${m.badgeColor}`}>
                      {m.mode}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{m.speed}</span>
                  </div>
                  <h4 className="text-lg font-black text-white mt-3">{m.model}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{m.desc}</p>
                </div>

                <div className="pt-4 flex items-center justify-between text-xs font-bold">
                  <span className={isSelected ? 'text-brand-400' : 'text-slate-500'}>
                    {isSelected ? '✓ Selected Mode' : 'Click to Select'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FINAL SUBMIT BAR */}
      <div className="p-6 bg-gradient-to-r from-brand-900/40 via-purple-900/40 to-slate-900 border border-brand-500/40 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-white">
            Ready to Generate &amp; Review Your AI Lesson Plan?
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            You will be able to edit all scenes, narration scripts, and whiteboard visuals before rendering.
          </p>
        </div>

        <button
          onClick={handleGenerateLesson}
          disabled={isGenerating}
          className="px-8 py-4 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-sm rounded-2xl shadow-2xl shadow-brand-500/30 flex items-center space-x-2 transition-all shrink-0 disabled:opacity-50"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate AI Lesson Plan &amp; Storyboard</span>
        </button>
      </div>

      {/* PROGRESS MODAL OVERLAY */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500 text-brand-400 mx-auto flex items-center justify-center">
              <RefreshCw className="w-8 h-8 animate-spin" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Generating Educational Lesson...</h3>
              <p className="text-xs text-slate-400">{genMessage}</p>
            </div>

            {/* Stepper indicator */}
            <div className="space-y-2 text-left">
              {[
                '1. Qwen 3 Document & Content Parsing',
                '2. Learning Objectives & Chapter Structure',
                '3. 10-Column Lesson Plan & Script Breakdown',
                `4. FLUX Dev & ${videoMode} Prompts`
              ].map((text, idx) => {
                const stepNum = idx + 1;
                const isDone = genStep > stepNum;
                const isCurr = genStep === stepNum;
                return (
                  <div key={idx} className="flex items-center space-x-3 text-xs">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        isDone
                          ? 'bg-emerald-500 text-slate-950'
                          : isCurr
                          ? 'bg-brand-600 text-white animate-pulse'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isDone ? '✓' : stepNum}
                    </span>
                    <span
                      className={
                        isDone ? 'text-emerald-400 font-semibold' : isCurr ? 'text-white font-bold' : 'text-slate-500'
                      }
                    >
                      {text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
