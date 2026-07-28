'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Scene, Project } from '@/types';
import { LessonPlanEditor } from '@/components/studio/LessonPlanEditor';
import { StoryboardEditor } from '@/components/studio/StoryboardEditor';
import { PipelineTracker } from '@/components/studio/PipelineTracker';
import { InteractiveVideoPlayer } from '@/components/studio/InteractiveVideoPlayer';
import { QuizAssessmentModule } from '@/components/studio/QuizAssessmentModule';
import { VideoTimelineEditor } from '@/components/studio/VideoTimelineEditor';
import {
  FileText,
  Layers,
  Cpu,
  Video,
  HelpCircle,
  Sliders,
  CheckCircle2,
  ArrowLeft,
  Share2,
  Download,
  Sparkles,
  BookOpen,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';

export default function ProjectStudioPage() {
  const params = useParams();
  const router = useRouter();
  const { projects, updateProject } = useApp();

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const project = projects.find((p) => p.id === id) || projects[0];

  const [activeTab, setActiveTab] = useState<
    'plan' | 'storyboard' | 'pipeline' | 'player' | 'quiz' | 'timeline'
  >('plan');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Project Not Found</h2>
        <p className="text-sm text-slate-400">The lesson project you requested does not exist in your library.</p>
        <Link href="/dashboard" className="inline-block px-5 py-2.5 bg-brand-600 text-white rounded-xl text-xs font-bold">
          Return to Library
        </Link>
      </div>
    );
  }

  const handleUpdateLessonPlanScenes = (updatedScenes: Scene[]) => {
    updateProject(project.id, {
      lessonPlan: {
        ...project.lessonPlan,
        scenes: updatedScenes
      }
    });
  };

  const handleUpdateQuizzes = (quizzes: any[]) => {
    updateProject(project.id, {
      lessonPlan: {
        ...project.lessonPlan,
        quizzes
      }
    });
  };

  const handleCopyShareLink = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    navigator.clipboard.writeText(url);
    setSaveToast('Shareable Project Studio URL Copied to Clipboard!');
    setTimeout(() => setSaveToast(null), 2500);
  };

  const tabs = [
    { id: 'plan', label: '1. Lesson Plan & Script', icon: FileText, count: project.lessonPlan.scenes.length },
    { id: 'storyboard', label: '2. Storyboard Editor', icon: Layers },
    { id: 'pipeline', label: '3. AI Pipeline Tracker', icon: Cpu },
    { id: 'player', label: '4. Video & Scrollable Viewer', icon: Video, highlight: true },
    { id: 'quiz', label: '5. Quizzes & Assessment', icon: HelpCircle, count: project.lessonPlan.quizzes?.length },
    { id: 'timeline', label: '6. Multi-Track Timeline', icon: Sliders }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Breadcrumb & Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-start space-x-3">
          <Link
            href="/dashboard"
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
                {project.status}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/40 rounded-full">
                {project.videoMode}
              </span>
              <span className="text-xs text-slate-400">
                {project.subject} • {project.gradeLevel}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">{project.title}</h1>
            <p className="text-xs text-slate-400">
              {project.chapterTitle} • Duration: {project.duration} • Voice: {project.narrationVoice}
            </p>
          </div>
        </div>

        {/* Action Button Group */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={handleCopyShareLink}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-colors"
          >
            <Share2 className="w-4 h-4 text-purple-400" />
            <span>Share Studio Link</span>
          </button>

          <button
            onClick={() => setActiveTab('player')}
            className="px-5 py-2.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 flex items-center space-x-2 transition-all"
          >
            <Video className="w-4 h-4" />
            <span>Open Video &amp; Scrollable Player</span>
          </button>
        </div>
      </div>

      {/* Save Notification Toast */}
      {saveToast && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* STUDIO TABS BAR */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isSelected = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                isSelected
                  ? t.highlight
                    ? 'bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-lg shadow-brand-500/25'
                    : 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
              {typeof t.count === 'number' && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT RENDERER */}
      <div className="pt-2">
        {activeTab === 'plan' && (
          <div className="space-y-8">
            {/* Topic Summary & Objectives Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                  AI Topic Summary
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {project.lessonPlan.topicSummary}
                </p>
              </div>

              <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Learning Objectives ({project.lessonPlan.learningObjectives.length})
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.lessonPlan.learningObjectives.map((o, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-brand-400 font-bold">•</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Important Definitions ({project.lessonPlan.importantDefinitions.length})
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {project.lessonPlan.importantDefinitions.map((d, idx) => (
                    <div key={idx} className="text-xs">
                      <span className="font-bold text-white">{d.term}:</span>{' '}
                      <span className="text-slate-400">{d.definition}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editable 10-Column Lesson Plan Table */}
            <LessonPlanEditor
              project={project}
              onUpdateLessonPlan={handleUpdateLessonPlanScenes}
              onProceedToStoryboard={() => setActiveTab('storyboard')}
            />
          </div>
        )}

        {activeTab === 'storyboard' && (
          <StoryboardEditor
            project={project}
            onUpdateScenes={handleUpdateLessonPlanScenes}
            onProceedToVideoGeneration={() => setActiveTab('pipeline')}
          />
        )}

        {activeTab === 'pipeline' && (
          <PipelineTracker
            project={project}
            onGenerationComplete={() => {
              updateProject(project.id, { status: 'Completed' });
              setActiveTab('player');
            }}
          />
        )}

        {activeTab === 'player' && (
          <InteractiveVideoPlayer project={project} />
        )}

        {activeTab === 'quiz' && (
          <QuizAssessmentModule
            project={project}
            onUpdateQuizzes={handleUpdateQuizzes}
          />
        )}

        {activeTab === 'timeline' && (
          <VideoTimelineEditor
            project={project}
            onUpdateScenes={handleUpdateLessonPlanScenes}
            onUpdateProjectMeta={(updated) => updateProject(project.id, updated)}
          />
        )}
      </div>
    </div>
  );
}
