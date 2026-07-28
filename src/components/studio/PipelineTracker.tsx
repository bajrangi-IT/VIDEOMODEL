'use client';

import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Sparkles,
  CheckCircle2,
  Cpu,
  RefreshCw,
  Video,
  FileText,
  Volume2,
  Music,
  Film,
  Database,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PipelineTrackerProps {
  project: Project;
  onGenerationComplete?: () => void;
}

interface PipelineStep {
  id: string;
  name: string;
  model: string;
  description: string;
  icon: any;
  status: 'pending' | 'processing' | 'completed';
  latency: string;
}

export const PipelineTracker: React.FC<PipelineTrackerProps> = ({
  project,
  onGenerationComplete
}) => {
  const { apiConfig } = useApp();
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(8); // All completed by default for demo
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const steps: PipelineStep[] = [
    {
      id: 'step-1',
      name: 'Content Extraction & Summary',
      model: 'CPU Parser / Document Reader',
      description: 'Parses PDF, PPTX, or notes text into structured educational content.',
      icon: FileText,
      status: currentStepIndex > 0 ? 'completed' : currentStepIndex === 0 ? 'processing' : 'pending',
      latency: '0.8s'
    },
    {
      id: 'step-2',
      name: 'AI Lesson Planning & Scripting',
      model: `Qwen 3 (${apiConfig.qwen3.provider})`,
      description: 'Creates topic summary, learning objectives, script, and 10-column lesson plan.',
      icon: Cpu,
      status: currentStepIndex > 1 ? 'completed' : currentStepIndex === 1 ? 'processing' : 'pending',
      latency: '3.2s'
    },
    {
      id: 'step-3',
      name: 'Scene & Storyboard Prompting',
      model: 'Scene Generator Engine',
      description: 'Breaks chapter into sequential scenes with customized visual prompts.',
      icon: Film,
      status: currentStepIndex > 2 ? 'completed' : currentStepIndex === 2 ? 'processing' : 'pending',
      latency: '1.4s'
    },
    {
      id: 'step-4',
      name: 'Educational Visuals & Diagrams',
      model: `FLUX Dev (${apiConfig.fluxDev.provider})`,
      description: 'Synthesizes whiteboard graphics, 2D animations, and scientific illustrations.',
      icon: Sparkles,
      status: currentStepIndex > 3 ? 'completed' : currentStepIndex === 3 ? 'processing' : 'pending',
      latency: '6.5s'
    },
    {
      id: 'step-5',
      name: 'Video Scene Synthesis',
      model:
        project.videoMode === 'Fast Mode'
          ? 'LTX Video Engine'
          : project.videoMode === 'Education Mode'
          ? 'CogVideoX-5B Cluster'
          : 'Wan 2.2 Cinematic GPU Node',
      description: `Generates consistent motion video scenes for ${project.videoMode}.`,
      icon: Video,
      status: currentStepIndex > 4 ? 'completed' : currentStepIndex === 4 ? 'processing' : 'pending',
      latency:
        project.videoMode === 'Fast Mode'
          ? '14.8s'
          : project.videoMode === 'Education Mode'
          ? '28.5s'
          : '42.0s'
    },
    {
      id: 'step-6',
      name: 'Teacher Narration TTS',
      model: `${project.narrationEngine} Voice Engine`,
      description: `Synthesizes clear ${project.narrationTone} voiceover with automatic emphasis.`,
      icon: Volume2,
      status: currentStepIndex > 5 ? 'completed' : currentStepIndex === 5 ? 'processing' : 'pending',
      latency: '2.1s'
    },
    {
      id: 'step-7',
      name: 'Subtitle & Caption Alignment',
      model: 'Whisper ASR',
      description: 'Generates word-level timestamps, SRT/VTT captions, and keyword highlights.',
      icon: FileText,
      status: currentStepIndex > 6 ? 'completed' : currentStepIndex === 6 ? 'processing' : 'pending',
      latency: '1.2s'
    },
    {
      id: 'step-8',
      name: 'Background Music Score',
      model: 'MusicGen Audio Generator',
      description: 'Composes educational ambient background soundtrack tailored to lesson mood.',
      icon: Music,
      status: currentStepIndex > 7 ? 'completed' : currentStepIndex === 7 ? 'processing' : 'pending',
      latency: '4.0s'
    },
    {
      id: 'step-9',
      name: 'FFmpeg Rendering & Multiplexing',
      model: 'FFmpeg Composer',
      description: 'Mixes video tracks, narration, music, subtitles, and interactive quiz triggers.',
      icon: Film,
      status: currentStepIndex >= 8 ? 'completed' : 'pending',
      latency: '2.8s'
    }
  ];

  const handleSimulatePipelineRun = () => {
    setIsGenerating(true);
    setCurrentStepIndex(0);
    setToastMsg('Initiating Open-Source AI Educational Video Pipeline...');

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCurrentStepIndex(step);
      if (step >= 8) {
        clearInterval(interval);
        setIsGenerating(false);
        setToastMsg('AI Educational Video Successfully Generated & Rendered to MP4!');
        try {
          confetti({
            particleCount: 75,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {}
        if (onGenerationComplete) {
          onGenerationComplete();
        }
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">
              Full AI Pipeline Architecture
            </span>
            <span className="text-xs text-slate-400">
              9 Open-Source Stages • Mode: {project.videoMode}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            EduMotion Open-Source AI Generation Pipeline
          </h3>
          <p className="text-xs text-slate-400">
            Every lesson video moves through dedicated AI models for planning, visuals, animation, voiceover, and audio mixing.
          </p>
        </div>

        <button
          onClick={handleSimulatePipelineRun}
          disabled={isGenerating}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 flex items-center space-x-2 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Running Pipeline...' : 'Re-Run AI Pipeline'}</span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Pipeline Diagram Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = step.status === 'completed';
          const isProcessing = step.status === 'processing';

          return (
            <div
              key={step.id}
              className={`p-4 rounded-2xl border transition-all relative ${
                isCompleted
                  ? 'bg-slate-900/60 border-slate-800'
                  : isProcessing
                  ? 'bg-slate-900 border-brand-500 shadow-xl shadow-brand-500/20 scale-[1.02]'
                  : 'bg-slate-950/40 border-slate-900 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2.5">
                  <div
                    className={`p-2 rounded-xl ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isProcessing
                        ? 'bg-brand-600/20 text-brand-400 animate-pulse'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Stage {idx + 1}
                    </span>
                    <h4 className="text-xs font-bold text-white leading-tight">{step.name}</h4>
                  </div>
                </div>

                <div className="shrink-0">
                  {isCompleted && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  {isProcessing && (
                    <RefreshCw className="w-5 h-5 text-brand-400 animate-spin" />
                  )}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                {step.description}
              </p>

              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="font-mono font-bold text-brand-300">{step.model}</span>
                <span className="text-slate-500 font-mono">{step.latency}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
