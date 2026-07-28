'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { FrameScrollableAnimation } from '@/components/scrollable/FrameScrollableAnimation';
import { OpenSourceApiModal } from '@/components/modals/OpenSourceApiModal';
import {
  Sparkles,
  Video,
  Layers,
  Cpu,
  Zap,
  GraduationCap,
  BookOpen,
  Building2,
  Share2,
  FileText,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  Play,
  Key,
  ShieldCheck,
  RefreshCw,
  Wand2
} from 'lucide-react';

export default function HomePage() {
  const { currentUser, setCurrentRole, projects } = useApp();
  const [selectedRoleTab, setSelectedRoleTab] = useState<
    'teachers' | 'students' | 'coaching' | 'creators' | 'schools'
  >('teachers');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  const roleInfo = {
    teachers: {
      title: 'For Teachers & Educators',
      subtitle: 'Convert classroom notes and presentations into engaging video lessons.',
      benefits: [
        'Upload PDF or PPTX slides to generate a 10-column editable lesson plan automatically.',
        'Teacher-style voiceover narration with pause and emphasis controls.',
        'Automatically generate end-of-lesson quizzes and export as printable PDF/CSV.',
        'Export as 1080p MP4 or shareable interactive scrollable web lessons.'
      ],
      cta: 'Create Teacher Lesson Now',
      href: '/create'
    },
    students: {
      title: 'For Students & Learners',
      subtitle: 'Convert difficult textbook chapters into simpler visual learning videos.',
      benefits: [
        'Break down dense chapter PDFs into clear visual explanations.',
        'Use Scrollable Frame Lesson Mode to review diagrams at your own pace.',
        'Test your understanding with auto-generated interactive quiz flashcards.',
        'Create revision summaries in Fast Mode (LTX Video) in seconds.'
      ],
      cta: 'Generate Student Revision Video',
      href: '/create'
    },
    coaching: {
      title: 'For Tutors & Coaching Institutes',
      subtitle: 'Produce subject-specific educational content at scale.',
      benefits: [
        'Create professional course lessons for Mathematics, Physics, Biology, and Chemistry.',
        'Choose Education Mode (CogVideoX) for balanced classroom quality.',
        'Track student quiz scores and generate performance reports.',
        'Add custom institutional logo and watermark overlays.'
      ],
      cta: 'Explore Coaching Content Hub',
      href: '/dashboard'
    },
    creators: {
      title: 'For Educational Content Creators',
      subtitle: 'Create YouTube lessons, explainer videos, course content, and tutorials.',
      benefits: [
        'Choose Cinematic Mode (Wan 2.2) for premium detailed animated scenes.',
        'Export in 16:9 YouTube, 9:16 Shorts/Reels, or 1:1 Social Media aspect ratios.',
        'High-resolution SVG diagrams and 2D explainer illustrations via FLUX Dev.',
        'Whisper ASR subtitles with editable font styles and amber keyword highlights.'
      ],
      cta: 'Launch Creator Studio',
      href: '/create'
    },
    schools: {
      title: 'For Schools, Colleges & EdTech Platforms',
      subtitle: 'Automate educational video creation for digital classrooms and learning portals.',
      benefits: [
        'Role-based access control for students, teachers, institution admins, and platform admins.',
        'Manage GPU workers, VRAM queues, and usage analytics.',
        '100% open-source model architecture (Qwen 3, FLUX Dev, Wan 2.2, XTTS v2, Whisper, MusicGen).',
        'Configure your own self-hosted or cloud GPU endpoints anytime.'
      ],
      cta: 'View Institution Admin Panel',
      href: '/admin'
    }
  };

  const currentRoleInfo = roleInfo[selectedRoleTab];

  return (
    <div className="min-h-screen space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 border-b border-slate-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-600/20 via-purple-600/20 to-indigo-600/20 border border-brand-500/30 text-brand-300 text-xs sm:text-sm font-semibold shadow-lg">
              <Sparkles className="w-4 h-4 text-brand-400 animate-pulse-slow" />
              <span>EduMotion AI • LessonForge AI Educational Video Engine</span>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-bold">
                100% Open-Source AI Ready
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
              Turn Learning Material Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-purple-400 to-indigo-400">
                Interactive Educational Videos
              </span>{' '}
              &amp; Scrollable Animations
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Upload PDFs, PowerPoint presentations, textbook chapters, notes, or raw text. EduMotion AI understands your content, creates an editable 10-column lesson plan, generates educational visuals with{' '}
              <span className="text-purple-300 font-semibold">FLUX Dev</span>, animates scenes with{' '}
              <span className="text-blue-300 font-semibold">Wan 2.2 / CogVideoX</span>, and adds teacher voiceovers, subtitles &amp; interactive quizzes.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/create"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-sm sm:text-base shadow-2xl shadow-brand-500/30 flex items-center space-x-2.5 transition-all transform hover:-translate-y-0.5"
              >
                <PlusIcon className="w-5 h-5" />
                <span>Create New Lesson Video</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/showcase"
                className="px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-bold text-sm sm:text-base flex items-center space-x-2 transition-all"
              >
                <Layers className="w-5 h-5 text-purple-400" />
                <span>Scrollable Frame Animation Demo</span>
              </Link>

              <button
                onClick={() => setIsApiModalOpen(true)}
                className="px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-sm sm:text-base flex items-center space-x-2 transition-all"
                title="Configure custom Open-Source AI API keys"
              >
                <Key className="w-5 h-5 text-amber-400" />
                <span>⚡ Open-Source API Keys</span>
              </button>
            </div>

            {/* Main User Journey Banner */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-slate-400">
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800">1. Upload PDF / PPT</span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800">2. AI Lesson Plan</span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800">3. Storyboard &amp; FLUX Dev</span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800">4. Video &amp; Voiceover</span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800">5. Interactive Quizzes &amp; MP4</span>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL REQUIREMENT SHOWCASE: FRAME TO SCROLLABLE ANIMATION ENGINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Interactive Centerpiece Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Video Converted Into Frames &amp; Scrollable Animation
          </h2>
          <p className="text-sm text-slate-400">
            Unlike generic text-to-video tools, EduMotion AI converts lesson videos into 60 FPS educational frames, enabling students to scroll through diagrams, read math formulas, and answer quiz checkpoints.
          </p>
        </div>

        {/* Embedded FrameScrollableAnimation component */}
        <FrameScrollableAnimation />
      </section>

      {/* TARGET USERS & WORKFLOW TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Designed for Educational Creators &amp; Institutions
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Tailored AI educational workflows for teachers, students, coaching institutes, and schools.
          </p>
        </div>

        {/* Role selector buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'teachers', label: '1. Teachers', icon: GraduationCap },
            { id: 'students', label: '2. Students', icon: BookOpen },
            { id: 'coaching', label: '3. Coaching Institutes', icon: Building2 },
            { id: 'creators', label: '4. Creators & Tutorials', icon: Video },
            { id: 'schools', label: '5. Schools & EdTech', icon: ShieldCheck }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedRoleTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedRoleTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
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

        {/* Active Target User Card */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-indigo-950/40 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-500/10 text-brand-400 rounded-full text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Specialized Educational Workflow</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white">{currentRoleInfo.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{currentRoleInfo.subtitle}</p>

            <ul className="space-y-3 pt-2">
              {currentRoleInfo.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex items-center space-x-4">
              <Link
                href={currentRoleInfo.href}
                className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-brand-500/25 flex items-center space-x-2 transition-all"
              >
                <span>{currentRoleInfo.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Quick Demo Lesson Examples
              </span>
              <Link href="/dashboard" className="text-xs font-bold text-brand-400 hover:underline">
                View All Projects →
              </Link>
            </div>

            <div className="space-y-3">
              {projects.slice(0, 3).map((proj) => (
                <Link
                  key={proj.id}
                  href={`/project/${proj.id}`}
                  className="block p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-brand-300 truncate">
                      {proj.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 ml-2">
                      {proj.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400">
                    <span>{proj.subject} • {proj.gradeLevel}</span>
                    <span className="text-emerald-400 font-semibold">{proj.videoMode}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI VIDEO GENERATION MODES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Choose Your AI Generation Mode
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Three tailored modes based on speed, visual quality, GPU VRAM requirements, and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Fast Mode */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold">
                  Fast Mode
                </span>
                <span className="text-xs font-mono text-slate-400">~15-30s Render</span>
              </div>
              <h3 className="text-xl font-black text-white mt-3">LTX Video Engine</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Best for short educational videos, quick lesson previews, student revision summaries, and low-cost generation.
              </p>

              <ul className="space-y-2 pt-4 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Faster processing &amp; instant previews</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Low GPU/VRAM requirement (RTX 4090 / 24GB)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Ideal for classroom summaries &amp; MVPs</span>
                </li>
              </ul>
            </div>

            <Link
              href="/create"
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl text-center block transition-colors"
            >
              Select Fast Mode
            </Link>
          </div>

          {/* Education Mode */}
          <div className="p-6 rounded-3xl bg-slate-900 border-2 border-brand-500 shadow-2xl shadow-brand-500/10 transition-all space-y-4 flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 px-3 py-0.5 bg-brand-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
              Recommended for Teachers
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/30 text-xs font-bold">
                  Education Mode
                </span>
                <span className="text-xs font-mono text-slate-400">~60s Balanced Render</span>
              </div>
              <h3 className="text-xl font-black text-white mt-3">CogVideoX Engine</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Best for standard educational lessons, whiteboard tutorials, visual explanations, and online coaching classes.
              </p>

              <ul className="space-y-2 pt-4 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Balanced quality &amp; smooth text-to-video</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Stable motion consistency across scenes</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Optimal for 3–10 minute classroom lessons</span>
                </li>
              </ul>
            </div>

            <Link
              href="/create"
              className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl text-center block shadow-lg transition-all"
            >
              Select Education Mode
            </Link>
          </div>

          {/* Cinematic Mode */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-bold">
                  Cinematic Mode
                </span>
                <span className="text-xs font-mono text-slate-400">~90s Premium Render</span>
              </div>
              <h3 className="text-xl font-black text-white mt-3">Wan 2.2 Cinematic</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Best for high-quality course content, marketing explainers, detailed animated scenes, and professional lectures.
              </p>

              <ul className="space-y-2 pt-4 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Breathtaking 4K cinematic visual quality</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Superior prompt fidelity &amp; molecular diagrams</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Supports H100 / A100 GPU cluster acceleration</span>
                </li>
              </ul>
            </div>

            <Link
              href="/create"
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl text-center block transition-colors"
            >
              Select Cinematic Mode
            </Link>
          </div>
        </div>
      </section>

      {/* OPEN-SOURCE API KEYS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-900/40 via-purple-900/40 to-slate-900 border border-brand-500/40 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
              <Key className="w-3.5 h-3.5" />
              <span>Open-Source AI API Key &amp; Model Manager</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Connect Your Custom Open-Source AI Endpoints Anytime
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              EduMotion AI is designed for open-source AI independence. Connect custom API keys or local endpoints for Qwen 3 (Ollama/vLLM), FLUX Dev, Wan 2.2, CogVideoX, LTX Video, XTTS v2, Whisper, and MusicGen — or use our instant high-fidelity simulated demo pipeline out-of-the-box!
            </p>
          </div>

          <div className="shrink-0 flex items-center space-x-3">
            <button
              onClick={() => setIsApiModalOpen(true)}
              className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl flex items-center space-x-2 transition-all"
            >
              <Key className="w-4 h-4" />
              <span>Open API Key Manager</span>
            </button>
          </div>
        </div>
      </section>

      {/* Open-Source API Modal instance for Homepage trigger */}
      <OpenSourceApiModal isOpen={isApiModalOpen} onClose={() => setIsApiModalOpen(false)} />
    </div>
  );
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
