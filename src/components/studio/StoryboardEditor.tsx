'use client';

import React, { useState } from 'react';
import { Project, Scene, VisualStyle } from '@/types';
import {
  Play,
  Copy,
  Trash2,
  Plus,
  RefreshCw,
  Upload,
  Music,
  Volume2,
  Sliders,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  Layers,
  Wand2
} from 'lucide-react';

interface StoryboardEditorProps {
  project: Project;
  onUpdateScenes: (updatedScenes: Scene[]) => void;
  onProceedToVideoGeneration: () => void;
}

const VISUAL_STYLES: VisualStyle[] = [
  'Educational whiteboard',
  'Animated infographic',
  '2D explainer animation',
  'Realistic cinematic style',
  'Cartoon/child-friendly style',
  'Scientific diagram style',
  'Minimal presentation style',
  'Classroom teaching style',
  'Corporate training style',
  'Historical/documentary style'
];

export const StoryboardEditor: React.FC<StoryboardEditorProps> = ({
  project,
  onUpdateScenes,
  onProceedToVideoGeneration
}) => {
  const [scenes, setScenes] = useState<Scene[]>(project.lessonPlan.scenes);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState<number>(0);
  const [activePreviewIdx, setActivePreviewIdx] = useState<number | null>(null);
  const [regeneratingIdx, setRegeneratingIdx] = useState<number | null>(null);
  const [globalStyle, setGlobalStyle] = useState<VisualStyle>(project.videoStyle || 'Realistic cinematic style');
  const [backgroundMusic, setBackgroundMusic] = useState<string>('Scientific Ambient (MusicGen)');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeScene = scenes[selectedSceneIdx] || scenes[0];

  const handleUpdateScene = (idx: number, updatedFields: Partial<Scene>) => {
    const next = [...scenes];
    next[idx] = { ...next[idx], ...updatedFields };
    setScenes(next);
    onUpdateScenes(next);
  };

  const handleApplyGlobalStyle = () => {
    const next = scenes.map((s) => ({ ...s, visualStyle: globalStyle }));
    setScenes(next);
    onUpdateScenes(next);
    setToastMessage(`Applied style "${globalStyle}" to all ${next.length} scenes!`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleRegenerateScene = (idx: number) => {
    setRegeneratingIdx(idx);
    setTimeout(() => {
      setRegeneratingIdx(null);
      setToastMessage(`Scene ${idx + 1} visuals & narration regenerated with FLUX Dev!`);
      setTimeout(() => setToastMessage(null), 2500);
    }, 1200);
  };

  const handleAddScene = () => {
    const newIdx = scenes.length + 1;
    const newScene: Scene = {
      id: `scene-${Date.now()}`,
      sceneNumber: newIdx,
      title: `Scene ${newIdx}: New Storyboard Segment`,
      duration: 45,
      narrationScript: 'Enter narration script for this storyboard scene...',
      visualDescription: 'Describe the visual graphic, chart, or animation...',
      onScreenText: 'KEY DEFINITION HEADER',
      diagramRequirement: true,
      animationPrompt: 'High quality educational illustration, FLUX Dev style...',
      subtitleText: 'Enter caption text for subtitles...',
      quizTrigger: false,
      visualStyle: globalStyle,
      imageUrl: 'https://images.unsplash.com/photo-1518173946687-a4c8a683392e?w=800&auto=format&fit=crop&q=80',
      status: 'Ready'
    };
    const next = [...scenes, newScene];
    setScenes(next);
    setSelectedSceneIdx(next.length - 1);
    onUpdateScenes(next);
  };

  const handleDeleteScene = (idx: number) => {
    if (scenes.length <= 1) return;
    const next = scenes.filter((_, i) => i !== idx).map((s, i) => ({ ...s, sceneNumber: i + 1 }));
    setScenes(next);
    setSelectedSceneIdx(0);
    onUpdateScenes(next);
  };

  const handleDuplicateScene = (idx: number) => {
    const source = scenes[idx];
    const duplicated: Scene = {
      ...source,
      id: `scene-${Date.now()}`,
      title: `${source.title} (Copy)`
    };
    const next = [...scenes];
    next.splice(idx + 1, 0, duplicated);
    const renumbered = next.map((s, i) => ({ ...s, sceneNumber: i + 1 }));
    setScenes(renumbered);
    setSelectedSceneIdx(idx + 1);
    onUpdateScenes(renumbered);
  };

  const handleSimulateCustomImageUpload = (idx: number) => {
    const sampleImages = [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&auto=format&fit=crop&q=80'
    ];
    const chosen = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    handleUpdateScene(idx, { imageUrl: chosen });
    setToastMessage(`Custom reference image uploaded for Scene ${idx + 1}!`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Controller Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-full">
              FLUX Dev + Wan 2.2 Ready
            </span>
            <span className="text-xs text-slate-400">
              {scenes.length} Interactive Storyboard Scenes
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">Interactive Storyboard &amp; Style Editor</h3>
          <p className="text-xs text-slate-400">
            Preview, reorder, upload reference images, and adjust visual styles per scene or across the full lesson.
          </p>
        </div>

        {/* Global Settings & Apply */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-700">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={globalStyle}
              onChange={(e) => setGlobalStyle(e.target.value as VisualStyle)}
              className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
            >
              {VISUAL_STYLES.map((style) => (
                <option key={style} value={style} className="bg-slate-900 text-white">
                  {style}
                </option>
              ))}
            </select>
            <button
              onClick={handleApplyGlobalStyle}
              className="px-2 py-1 bg-brand-600 hover:bg-brand-500 text-white text-[10px] font-bold rounded-lg transition-colors"
            >
              Apply All
            </button>
          </div>

          <button
            onClick={onProceedToVideoGeneration}
            className="px-5 py-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 flex items-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Render Video with {project.videoMode}</span>
          </button>
        </div>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Storyboard Work Area: 4 Cols Thumbnails / 8 Cols Active Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Storyboard Filmstrip / Card List */}
        <div className="lg:col-span-4 space-y-3 max-h-[680px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Scenes List ({scenes.length})
            </span>
            <button
              onClick={handleAddScene}
              className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Scene</span>
            </button>
          </div>

          {scenes.map((scene, idx) => {
            const isSelected = selectedSceneIdx === idx;
            return (
              <div
                key={scene.id}
                onClick={() => setSelectedSceneIdx(idx)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-slate-900 border-brand-500 shadow-xl shadow-brand-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative w-24 h-16 rounded-lg bg-slate-950 overflow-hidden shrink-0 border border-slate-700">
                    <img
                      src={scene.imageUrl}
                      alt={scene.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-slate-900/80 text-[10px] font-mono font-bold text-white rounded">
                      #{idx + 1}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{scene.title}</span>
                      <span className="text-[10px] font-mono text-slate-400">{scene.duration}s</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-snug">
                      {scene.narrationScript}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-brand-400 px-2 py-0.5 bg-brand-500/10 rounded">
                        {scene.visualStyle.split(' ')[0]}
                      </span>
                      <div
                        className="flex items-center space-x-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => handleDuplicateScene(idx)}
                          className="p-1 text-slate-400 hover:text-white"
                          title="Duplicate"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteScene(idx)}
                          disabled={scenes.length <= 1}
                          className="p-1 text-slate-400 hover:text-red-400 disabled:opacity-30"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 8 Cols: Comprehensive Active Scene Studio */}
        {activeScene && (
          <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
            {/* Active Scene Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-8 rounded-xl bg-brand-600/20 border border-brand-500/40 text-brand-400 font-black text-sm flex items-center justify-center">
                  #{selectedSceneIdx + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{activeScene.title}</h3>
                  <p className="text-xs text-slate-400">
                    Duration: {activeScene.duration}s • Style: {activeScene.visualStyle}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSimulateCustomImageUpload(selectedSceneIdx)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-purple-400" />
                  <span>Upload Reference</span>
                </button>

                <button
                  onClick={() => handleRegenerateScene(selectedSceneIdx)}
                  disabled={regeneratingIdx === selectedSceneIdx}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-brand-400 text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      regeneratingIdx === selectedSceneIdx ? 'animate-spin' : ''
                    }`}
                  />
                  <span>Regenerate Scene</span>
                </button>
              </div>
            </div>

            {/* Scene Visual Preview Box */}
            <div className="relative w-full h-64 sm:h-80 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 group">
              <img
                src={activeScene.imageUrl}
                alt={activeScene.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

              {/* On-Screen Text Overlay preview */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col items-center text-center">
                <div className="px-4 py-1.5 bg-slate-900/90 backdrop-blur-md border border-brand-500/40 rounded-full text-sm font-mono font-bold text-brand-300 shadow-xl">
                  {activeScene.onScreenText}
                </div>
                <div className="mt-2 px-3 py-1 bg-black/60 rounded text-xs text-white">
                  {activeScene.subtitleText}
                </div>
              </div>

              {/* Play Scene Audio Preview CTA */}
              <div className="absolute top-4 right-4">
                <button
                  onClick={() =>
                    setActivePreviewIdx(activePreviewIdx === selectedSceneIdx ? null : selectedSceneIdx)
                  }
                  className="px-3 py-1.5 bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-bold text-white flex items-center space-x-1.5 shadow-lg"
                >
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {activePreviewIdx === selectedSceneIdx ? 'Playing Voiceover...' : 'Preview Narration'}
                  </span>
                </button>
              </div>
            </div>

            {/* Editable Fields for Active Scene */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Scene Title
                </label>
                <input
                  type="text"
                  value={activeScene.title}
                  onChange={(e) => handleUpdateScene(selectedSceneIdx, { title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Visual Style
                </label>
                <select
                  value={activeScene.visualStyle}
                  onChange={(e) =>
                    handleUpdateScene(selectedSceneIdx, { visualStyle: e.target.value as VisualStyle })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:ring-1 focus:ring-brand-500"
                >
                  {VISUAL_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Narration Script (Voiceover)
                </label>
                <textarea
                  rows={3}
                  value={activeScene.narrationScript}
                  onChange={(e) =>
                    handleUpdateScene(selectedSceneIdx, { narrationScript: e.target.value })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:ring-1 focus:ring-brand-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  On-Screen Text / Formula Header
                </label>
                <input
                  type="text"
                  value={activeScene.onScreenText}
                  onChange={(e) =>
                    handleUpdateScene(selectedSceneIdx, { onScreenText: e.target.value })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono font-bold text-brand-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Duration (Seconds)
                </label>
                <input
                  type="number"
                  value={activeScene.duration}
                  onChange={(e) =>
                    handleUpdateScene(selectedSceneIdx, { duration: Number(e.target.value) })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  FLUX / Video Model Prompt
                </label>
                <textarea
                  rows={2}
                  value={activeScene.animationPrompt}
                  onChange={(e) =>
                    handleUpdateScene(selectedSceneIdx, { animationPrompt: e.target.value })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-300 focus:ring-1 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
