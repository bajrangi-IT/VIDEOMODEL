'use client';

import React, { useState } from 'react';
import { Project } from '@/types';
import { FrameScrollableAnimation } from '@/components/scrollable/FrameScrollableAnimation';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  Share2,
  FileText,
  Video,
  Layers,
  HelpCircle,
  CheckCircle2,
  FileSpreadsheet,
  Settings,
  Sparkles,
  Maximize2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface InteractiveVideoPlayerProps {
  project: Project;
}

export const InteractiveVideoPlayer: React.FC<InteractiveVideoPlayerProps> = ({ project }) => {
  const [viewMode, setViewMode] = useState<'video' | 'scrollable' | 'subtitles'>('video');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [subtitleStyle, setSubtitleStyle] = useState<{
    font: 'sans' | 'serif' | 'mono';
    position: 'bottom' | 'middle' | 'top';
    bgOpacity: number;
    highlightKeywords: boolean;
  }>({
    font: 'sans',
    position: 'bottom',
    bgOpacity: 0.85,
    highlightKeywords: true
  });
  const [selectedQuality, setSelectedQuality] = useState<'720p' | '1080p' | '4K Premium'>('1080p');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const totalDuration = project.totalDurationSeconds || 225;

  const handleSimulateDownload = (format: string, ext: string) => {
    setDownloadToast(`Downloading ${format} (${ext})... Ready!`);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}
    setTimeout(() => setDownloadToast(null), 3000);
  };

  const handleDownloadSrt = () => {
    const blob = new Blob([project.subtitlesSrt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.id}-subtitles.srt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleSimulateDownload('Subtitles SRT File', '.srt');
  };

  const handleDownloadVtt = () => {
    const blob = new Blob([project.subtitlesVtt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.id}-subtitles.vtt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleSimulateDownload('Subtitles VTT File', '.vtt');
  };

  const handleDownloadScript = () => {
    const content = `# LESSON SCRIPT & REVISION NOTES: ${project.title}
Subject: ${project.subject} | Grade: ${project.gradeLevel}

## TOPIC SUMMARY
${project.lessonPlan.topicSummary}

## LEARNING OBJECTIVES
${project.lessonPlan.learningObjectives.map((o, idx) => `${idx + 1}. ${o}`).join('\n')}

## FULL SCENE-BY-SCENE NARRATION SCRIPT
${project.lessonPlan.scenes.map((s) => `### Scene ${s.sceneNumber}: ${s.title} (${s.duration}s)\nVoiceover: "${s.narrationScript}"\nOn-Screen Text: ${s.onScreenText}\n`).join('\n\n')}

## REVISION NOTES
${project.lessonPlan.revisionNotes}
`;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.id}-lesson-script.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleSimulateDownload('Lesson Script & Revision Notes', '.md / PDF');
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher Tabs Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('video')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              viewMode === 'video'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>MP4 Educational Video</span>
          </button>

          <button
            onClick={() => setViewMode('scrollable')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              viewMode === 'scrollable'
                ? 'bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-lg shadow-purple-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Scrollable Frame Lesson Mode</span>
          </button>

          <button
            onClick={() => setViewMode('subtitles')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              viewMode === 'subtitles'
                ? 'bg-slate-800 text-white border border-slate-700'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Subtitles &amp; Captions</span>
          </button>
        </div>

        {/* Quality & Download Bar */}
        <div className="flex items-center space-x-2">
          <select
            value={selectedQuality}
            onChange={(e) => setSelectedQuality(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-white"
          >
            <option value="720p">720p Standard MP4</option>
            <option value="1080p">1080p Full HD MP4</option>
            <option value="4K Premium">4K Premium Ultra HD</option>
          </select>

          <button
            onClick={() => handleSimulateDownload(`MP4 Educational Video (${selectedQuality})`, '.mp4')}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-500/25 flex items-center space-x-1.5 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download MP4</span>
          </button>
        </div>
      </div>

      {/* Download Toast Notification */}
      {downloadToast && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{downloadToast}</span>
        </div>
      )}

      {/* Main View Area */}
      {viewMode === 'video' && (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Simulated Educational MP4 Player Viewport */}
          <div className="relative w-full aspect-video bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center group overflow-hidden">
            {/* Visual background image of active project */}
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Top Badge Overlay */}
            <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
              <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-full text-xs font-bold text-white flex items-center space-x-1.5">
                <Video className="w-3.5 h-3.5 text-brand-400" />
                <span>
                  {project.videoMode} • {project.narrationVoice}
                </span>
              </span>
              <span className="px-3 py-1 bg-purple-900/80 backdrop-blur-md border border-purple-500/40 rounded-full text-xs font-bold text-purple-200">
                Whisper Auto-Captions
              </span>
            </div>

            {/* On-Screen Text & Formula Header */}
            <div className="absolute top-16 left-6 right-6 z-10 flex justify-center">
              <div className="px-5 py-2 bg-slate-900/90 backdrop-blur-md border border-brand-500/50 rounded-full text-sm sm:text-base font-mono font-black text-brand-300 shadow-2xl">
                6 CO₂ + 6 H₂O + Light Energy → C₆H₁₂O₆ + 6 O₂
              </div>
            </div>

            {/* Center Play Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="z-10 w-20 h-20 rounded-full bg-brand-600/90 hover:bg-brand-500 text-white flex items-center justify-center shadow-2xl shadow-brand-500/40 hover:scale-110 transition-transform"
            >
              {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </button>

            {/* Subtitle Caption Box at Bottom */}
            <div
              className={`absolute left-6 right-6 z-10 flex justify-center transition-all ${
                subtitleStyle.position === 'bottom'
                  ? 'bottom-16'
                  : subtitleStyle.position === 'middle'
                  ? 'top-1/2 -translate-y-1/2'
                  : 'top-28'
              }`}
            >
              <div
                className="px-6 py-2.5 rounded-xl text-center font-semibold text-sm sm:text-base text-white shadow-2xl max-w-3xl"
                style={{
                  backgroundColor: `rgba(15, 23, 42, ${subtitleStyle.bgOpacity})`,
                  fontFamily:
                    subtitleStyle.font === 'mono'
                      ? 'monospace'
                      : subtitleStyle.font === 'serif'
                      ? 'serif'
                      : 'sans-serif'
                }}
              >
                Welcome to cellular bioenergetics! The secret lies inside microscopic solar factories called{' '}
                {subtitleStyle.highlightKeywords ? (
                  <span className="text-amber-400 font-bold underline">chloroplasts</span>
                ) : (
                  'chloroplasts'
                )}
                . Let&apos;s explore how plants capture sunlight.
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-10 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 p-3 sm:p-4 flex flex-col space-y-2">
              {/* Progress scrubber */}
              <input
                type="range"
                min={0}
                max={totalDuration}
                value={currentTime}
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                className="w-full accent-brand-500 bg-slate-800 rounded-lg cursor-pointer h-1.5"
              />

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 hover:bg-slate-800 rounded-lg text-white"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-1.5 hover:bg-slate-800 rounded-lg text-white"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <span className="font-mono text-slate-300">
                    {Math.floor(currentTime / 60)}:{String(currentTime % 60).padStart(2, '0')} /{' '}
                    {Math.floor(totalDuration / 60)}:{String(totalDuration % 60).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Audio Waveform: 44.1kHz • XTTS v2 Narrator
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Export Cards Bar below player */}
          <div className="p-4 bg-slate-900/90 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => handleSimulateDownload('Full HD MP4 Video', '.mp4')}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-colors flex items-center space-x-2.5"
            >
              <Video className="w-5 h-5 text-brand-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Download MP4</div>
                <div className="text-[10px] text-slate-400">{selectedQuality} Video</div>
              </div>
            </button>

            <button
              onClick={handleDownloadSrt}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-colors flex items-center space-x-2.5"
            >
              <FileText className="w-5 h-5 text-purple-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Subtitles SRT</div>
                <div className="text-[10px] text-slate-400">Whisper ASR Text</div>
              </div>
            </button>

            <button
              onClick={handleDownloadScript}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-colors flex items-center space-x-2.5"
            >
              <Layers className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Lesson Script MD/PDF</div>
                <div className="text-[10px] text-slate-400">Full voiceover &amp; notes</div>
              </div>
            </button>

            <button
              onClick={() => handleSimulateDownload('Interactive Quiz Package', '.csv / .json')}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-colors flex items-center space-x-2.5"
            >
              <FileSpreadsheet className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Export Quizzes</div>
                <div className="text-[10px] text-slate-400">CSV, JSON, PDF</div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Scrollable Frame Lesson Mode */}
      {viewMode === 'scrollable' && (
        <FrameScrollableAnimation
          title={`Scrollable Lesson Animation: ${project.title}`}
          subtitle={`Interactive frame-by-frame presentation of ${project.subject} • Click any frame to jump or use auto-play.`}
          quizzes={project.lessonPlan.quizzes}
        />
      )}

      {/* Subtitles & Captions Editor Mode */}
      {viewMode === 'subtitles' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Subtitle &amp; Caption Customizer</h3>
              <p className="text-xs text-slate-400">
                Generated automatically using Whisper ASR. Customize fonts, colors, and keyword highlights or download SRT/VTT files.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadSrt}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4 text-brand-400" />
                <span>Download .SRT</span>
              </button>
              <button
                onClick={handleDownloadVtt}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Download .VTT</span>
              </button>
            </div>
          </div>

          {/* Subtitle Style Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Font Style</label>
              <select
                value={subtitleStyle.font}
                onChange={(e) => setSubtitleStyle({ ...subtitleStyle, font: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              >
                <option value="sans">Sans-Serif (Modern Clean)</option>
                <option value="serif">Serif (Academic Document)</option>
                <option value="mono">Monospace (Scientific)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Screen Position</label>
              <select
                value={subtitleStyle.position}
                onChange={(e) => setSubtitleStyle({ ...subtitleStyle, position: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              >
                <option value="bottom">Bottom (Standard Video)</option>
                <option value="middle">Middle Center (Highlight Mode)</option>
                <option value="top">Top Header Banner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Background Box Opacity
              </label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={subtitleStyle.bgOpacity}
                onChange={(e) =>
                  setSubtitleStyle({ ...subtitleStyle, bgOpacity: Number(e.target.value) })
                }
                className="w-full accent-brand-500 mt-2"
              />
            </div>

            <div className="flex items-center">
              <label className="inline-flex items-center cursor-pointer mt-4">
                <input
                  type="checkbox"
                  checked={subtitleStyle.highlightKeywords}
                  onChange={(e) =>
                    setSubtitleStyle({ ...subtitleStyle, highlightKeywords: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 bg-slate-900 border-slate-700"
                />
                <span className="ml-2 text-xs font-semibold text-slate-300">
                  Highlight Key Terms in Amber
                </span>
              </label>
            </div>
          </div>

          {/* Subtitles Preview Textarea */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Subtitles SRT Format Source
            </label>
            <textarea
              rows={8}
              readOnly
              value={project.subtitlesSrt}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 leading-relaxed focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};
