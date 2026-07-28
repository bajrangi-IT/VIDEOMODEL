'use client';

import React, { useState } from 'react';
import { Project, Scene, AspectRatio } from '@/types';
import {
  Sliders,
  Video,
  Volume2,
  Music,
  FileText,
  HelpCircle,
  Scissors,
  RefreshCw,
  Eye,
  CheckCircle2,
  Download,
  Share2,
  Sparkles,
  Layers,
  Image as ImageIcon
} from 'lucide-react';

interface VideoTimelineEditorProps {
  project: Project;
  onUpdateScenes: (scenes: Scene[]) => void;
  onUpdateProjectMeta: (updated: Partial<Project>) => void;
}

export const VideoTimelineEditor: React.FC<VideoTimelineEditorProps> = ({
  project,
  onUpdateScenes,
  onUpdateProjectMeta
}) => {
  const [scenes, setScenes] = useState<Scene[]>(project.lessonPlan.scenes);
  const [narrationVolume, setNarrationVolume] = useState<number>(90);
  const [musicVolume, setMusicVolume] = useState<number>(35);
  const [showWatermark, setShowWatermark] = useState<boolean>(true);
  const [showIntroOutro, setShowIntroOutro] = useState<boolean>(true);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(project.aspectRatio || '16:9');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleDurationChange = (idx: number, delta: number) => {
    const next = [...scenes];
    const newDur = Math.max(10, (next[idx].duration || 30) + delta);
    next[idx] = { ...next[idx], duration: newDur };
    setScenes(next);
    onUpdateScenes(next);
  };

  const handleAspectRatioChange = (ratio: AspectRatio) => {
    setAspectRatio(ratio);
    onUpdateProjectMeta({ aspectRatio: ratio });
    setToastMsg(`Video aspect ratio switched to ${ratio}`);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleSaveTimeline = () => {
    onUpdateScenes(scenes);
    setToastMsg('Timeline Tracks, Audio Mixing & Overlays Saved!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  const totalDuration = scenes.reduce((acc, s) => acc + (s.duration || 30), 0);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-brand-600/20 text-brand-400 border border-brand-500/30 rounded-full">
              Browser-Based Multi-Track Editor
            </span>
            <span className="text-xs text-slate-400">
              Total Duration: {Math.floor(totalDuration / 60)}:{String(totalDuration % 60).padStart(2, '0')}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Timeline Studio, Audio Mixing &amp; Overlays
          </h3>
          <p className="text-xs text-slate-400">
            Reorder, trim, and adjust individual tracks for video scenes, voiceover, background music, subtitles, and interactive quiz triggers.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={aspectRatio}
            onChange={(e) => handleAspectRatioChange(e.target.value as AspectRatio)}
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <option value="16:9">16:9 (Desktop / YouTube)</option>
            <option value="9:16">9:16 (Shorts / Reels / Mobile)</option>
            <option value="1:1">1:1 (Social Square)</option>
          </select>

          <button
            onClick={handleSaveTimeline}
            className="px-4 py-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center space-x-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save Timeline</span>
          </button>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Mixer & Overlay Toggle Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-1">
            <span className="flex items-center space-x-1">
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Teacher Narration Vol</span>
            </span>
            <span>{narrationVolume}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={narrationVolume}
            onChange={(e) => setNarrationVolume(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-1">
            <span className="flex items-center space-x-1">
              <Music className="w-3.5 h-3.5 text-purple-400" />
              <span>MusicGen Ambient Vol</span>
            </span>
            <span>{musicVolume}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={musicVolume}
            onChange={(e) => setMusicVolume(Number(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <div className="flex items-center">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showWatermark}
              onChange={(e) => setShowWatermark(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 bg-slate-900 border-slate-700"
            />
            <span className="ml-2 text-xs font-semibold text-slate-300">
              EduMotion AI Watermark / Logo Overlay
            </span>
          </label>
        </div>

        <div className="flex items-center">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showIntroOutro}
              onChange={(e) => setShowIntroOutro(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 bg-slate-900 border-slate-700"
            />
            <span className="ml-2 text-xs font-semibold text-slate-300">
              Include Animated Intro &amp; Outro Title Slide
            </span>
          </label>
        </div>
      </div>

      {/* Multi-Track Interactive Timeline View */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4 overflow-x-auto">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Multi-Track Synchronization Timeline
        </h4>

        {/* Track 1: Video Scenes Track */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-brand-400">
            <span className="flex items-center space-x-1.5">
              <Video className="w-3.5 h-3.5" />
              <span>TRACK 1: AI VIDEO SCENES ({project.videoMode})</span>
            </span>
            <span>Drag borders or click trim buttons to extend/shorten duration</span>
          </div>
          <div className="flex space-x-2 min-w-[720px] bg-slate-950 p-2 rounded-xl border border-slate-800">
            {scenes.map((scene, idx) => {
              const widthPct = Math.max(12, ((scene.duration || 30) / totalDuration) * 100);
              return (
                <div
                  key={scene.id}
                  style={{ width: `${widthPct}%` }}
                  className="bg-slate-900 border border-slate-700 hover:border-brand-500 rounded-lg p-2.5 flex flex-col justify-between group transition-colors relative shrink-0 min-w-[120px]"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-white truncate">
                    <span>Scene {idx + 1}</span>
                    <span className="font-mono text-slate-400">{scene.duration}s</span>
                  </div>
                  <div className="text-[10px] text-slate-400 truncate mt-1">
                    {scene.title}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-800 pt-1">
                    <button
                      onClick={() => handleDurationChange(idx, -5)}
                      className="text-[9px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded"
                    >
                      -5s
                    </button>
                    <button
                      onClick={() => handleDurationChange(idx, 5)}
                      className="text-[9px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded"
                    >
                      +5s
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Track 2: Teacher Narration Track */}
        <div className="space-y-1 pt-2">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
            <span className="flex items-center space-x-1.5">
              <Volume2 className="w-3.5 h-3.5" />
              <span>TRACK 2: AI TEACHER NARRATION ({project.narrationVoice})</span>
            </span>
            <span>XTTS v2 Synchronized Waveform</span>
          </div>
          <div className="flex space-x-2 min-w-[720px] bg-slate-950 p-2 rounded-xl border border-slate-800">
            {scenes.map((scene, idx) => {
              const widthPct = Math.max(12, ((scene.duration || 30) / totalDuration) * 100);
              return (
                <div
                  key={idx}
                  style={{ width: `${widthPct}%` }}
                  className="bg-emerald-950/40 border border-emerald-500/40 rounded-lg p-2 flex items-center justify-center shrink-0 min-w-[120px]"
                >
                  <div className="text-[10px] font-mono text-emerald-300 truncate">
                    &ldquo;{scene.narrationScript.slice(0, 32)}...&rdquo;
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Track 3: Subtitles & Captions Track */}
        <div className="space-y-1 pt-2">
          <div className="flex items-center justify-between text-xs font-bold text-purple-400">
            <span className="flex items-center space-x-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>TRACK 3: WHISPER SUBTITLES &amp; CAPTIONS</span>
            </span>
            <span>SRT / VTT Burn-in ready</span>
          </div>
          <div className="flex space-x-2 min-w-[720px] bg-slate-950 p-2 rounded-xl border border-slate-800">
            {scenes.map((scene, idx) => {
              const widthPct = Math.max(12, ((scene.duration || 30) / totalDuration) * 100);
              return (
                <div
                  key={idx}
                  style={{ width: `${widthPct}%` }}
                  className="bg-purple-950/40 border border-purple-500/40 rounded-lg p-2 flex items-center justify-center shrink-0 min-w-[120px]"
                >
                  <div className="text-[10px] font-mono text-purple-300 truncate">
                    Caption Block #{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Track 4: Interactive Quiz Checkpoints Track */}
        <div className="space-y-1 pt-2">
          <div className="flex items-center justify-between text-xs font-bold text-amber-400">
            <span className="flex items-center space-x-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TRACK 4: INTERACTIVE QUIZ CHECKPOINTS ({project.lessonPlan.quizzes.length})</span>
            </span>
            <span>Pause-and-assess triggers</span>
          </div>
          <div className="flex space-x-2 min-w-[720px] bg-slate-950 p-2 rounded-xl border border-slate-800">
            {scenes.map((scene, idx) => {
              const widthPct = Math.max(12, ((scene.duration || 30) / totalDuration) * 100);
              const hasQuiz = scene.quizTrigger;
              return (
                <div
                  key={idx}
                  style={{ width: `${widthPct}%` }}
                  className={`rounded-lg p-2 flex items-center justify-center shrink-0 min-w-[120px] border ${
                    hasQuiz
                      ? 'bg-amber-950/40 border-amber-500/50 text-amber-300 font-bold'
                      : 'bg-slate-900/30 border-slate-800 text-slate-600'
                  }`}
                >
                  <div className="text-[10px] font-mono truncate">
                    {hasQuiz ? '★ Quiz Trigger Attached' : 'No Quiz'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
