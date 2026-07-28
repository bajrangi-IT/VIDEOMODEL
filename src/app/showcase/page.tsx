'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { FrameScrollableAnimation } from '@/components/scrollable/FrameScrollableAnimation';
import { Layers, Sparkles, Video, CheckCircle2, ArrowRight, Film } from 'lucide-react';
import Link from 'next/link';

export default function ShowcasePage() {
  const { projects } = useApp();
  const [selectedProjId, setSelectedProjId] = useState<string>(projects[0]?.id || 'proj-photosynthesis-101');

  const selectedProj = projects.find((p) => p.id === selectedProjId) || projects[0];

  // Extract frames from project scenes or default
  const allFrames = selectedProj?.lessonPlan?.scenes?.flatMap((s) => s.frames || []) || undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Special Visual Conversion Engine</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Stunning Video-to-Scrollable-Animation Conversion
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Watch how EduMotion AI transforms educational videos into high-resolution visual frames, then synthesizes them into an interactive scrollable learning animation with math formulas and quiz checkpoints.
        </p>
      </div>

      {/* Project Selector Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {projects.map((proj) => {
          const isSelected = proj.id === selectedProjId;
          return (
            <button
              key={proj.id}
              onClick={() => setSelectedProjId(proj.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-brand-600 to-purple-600 border-transparent text-white shadow-xl shadow-brand-500/25 scale-105'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <span>{proj.title}</span>
            </button>
          );
        })}
      </div>

      {/* The Scrollable Frame Animation Viewport */}
      {selectedProj && (
        <FrameScrollableAnimation
          title={`Interactive Scrollable Lesson: ${selectedProj.title}`}
          subtitle={`Subject: ${selectedProj.subject} • Grade Level: ${selectedProj.gradeLevel} • Use the frame scrubber or click thumbnails below.`}
          frames={allFrames}
          quizzes={selectedProj.lessonPlan.quizzes}
        />
      )}

      {/* 3-Column Breakdown: How the conversion works */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-600/20 border border-brand-500/40 text-brand-400 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="text-lg font-bold text-white">AI Content Understanding &amp; Storyboarding</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Qwen 3 reads your textbook PDF or PowerPoint slides, extracts learning objectives, and divides the lesson into logical scenes with visual descriptions.
          </p>
        </div>

        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-600/20 border border-purple-500/40 text-purple-400 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="text-lg font-bold text-white">High-Resolution Frame Generation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            FLUX Dev and SVG diagram generators synthesize crisp educational whiteboard diagrams, scientific models, and molecular structures at 60 FPS.
          </p>
        </div>

        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="text-lg font-bold text-white">Interactive Scrollable Lesson Animation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Students can scroll through the frames at their own pace, pause at formulas, read synced XTTS v2 voiceovers, and answer interactive quiz checkpoints.
          </p>
        </div>
      </div>

      {/* CTA Bottom Banner */}
      <div className="p-8 bg-gradient-to-r from-brand-900/40 via-purple-900/40 to-slate-900 border border-slate-800 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-white">
            Ready to Convert Your Own Educational Document?
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Upload any PDF, PowerPoint presentation, or paste chapter notes to generate your first lesson.
          </p>
        </div>
        <Link
          href="/create"
          className="px-6 py-3.5 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl flex items-center space-x-2 transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Create My AI Lesson Now</span>
        </Link>
      </div>
    </div>
  );
}
