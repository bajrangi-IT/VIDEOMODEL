'use client';

import React, { useState } from 'react';
import { Project, Scene, VisualStyle } from '@/types';
import {
  Plus,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Sparkles,
  CheckCircle2,
  Save,
  HelpCircle,
  Wand2,
  Edit3
} from 'lucide-react';

interface LessonPlanEditorProps {
  project: Project;
  onUpdateLessonPlan: (updatedScenes: Scene[]) => void;
  onProceedToStoryboard: () => void;
}

export const LessonPlanEditor: React.FC<LessonPlanEditorProps> = ({
  project,
  onUpdateLessonPlan,
  onProceedToStoryboard
}) => {
  const [scenes, setScenes] = useState<Scene[]>(project.lessonPlan.scenes);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleFieldChange = (index: number, field: keyof Scene, value: any) => {
    const next = [...scenes];
    next[index] = {
      ...next[index],
      [field]: value
    };
    setScenes(next);
  };

  const handleAddScene = () => {
    const newIdx = scenes.length + 1;
    const newScene: Scene = {
      id: `scene-${Date.now()}`,
      sceneNumber: newIdx,
      title: `Scene ${newIdx}: New Lesson Segment`,
      duration: 45,
      narrationScript: 'Enter narration script for this scene...',
      visualDescription: 'Describe the visual graphic, chart, or animation...',
      onScreenText: 'KEY ON-SCREEN HEADER',
      diagramRequirement: true,
      animationPrompt: 'Educational 4K illustration style prompt for video model...',
      subtitleText: 'Enter caption text for subtitles...',
      quizTrigger: false,
      visualStyle: project.videoStyle || 'Realistic cinematic style',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      status: 'Ready'
    };
    const next = [...scenes, newScene];
    setScenes(next);
    onUpdateLessonPlan(next);
  };

  const handleDeleteScene = (index: number) => {
    if (scenes.length <= 1) return;
    const filtered = scenes.filter((_, idx) => idx !== index).map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    setScenes(filtered);
    onUpdateLessonPlan(filtered);
  };

  const handleDuplicateScene = (index: number) => {
    const source = scenes[index];
    const duplicated: Scene = {
      ...source,
      id: `scene-${Date.now()}`,
      title: `${source.title} (Copy)`,
      sceneNumber: index + 2
    };
    const next = [...scenes];
    next.splice(index + 1, 0, duplicated);
    const renumbered = next.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    setScenes(renumbered);
    onUpdateLessonPlan(renumbered);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const next = [...scenes];
    const temp = next[index - 1];
    next[index - 1] = next[index];
    next[index] = temp;
    const renumbered = next.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    setScenes(renumbered);
    onUpdateLessonPlan(renumbered);
  };

  const handleMoveDown = (index: number) => {
    if (index === scenes.length - 1) return;
    const next = [...scenes];
    const temp = next[index + 1];
    next[index + 1] = next[index];
    next[index] = temp;
    const renumbered = next.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    setScenes(renumbered);
    onUpdateLessonPlan(renumbered);
  };

  const handleSave = () => {
    onUpdateLessonPlan(scenes);
    setSaveMessage('Lesson Plan & Script Changes Saved successfully!');
    setTimeout(() => setSaveMessage(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-brand-600/20 text-brand-400 border border-brand-500/30 rounded-full">
              Qwen 3 Generated Plan
            </span>
            <span className="text-xs text-slate-400">
              {scenes.length} Scenes • Total Duration: ~
              {Math.round(scenes.reduce((acc, s) => acc + (s.duration || 0), 0) / 60)} min
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Editable AI Lesson Plan &amp; Script Breakdown
          </h3>
          <p className="text-xs text-slate-400">
            Review and edit all 10 required fields per scene before rendering your educational video.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleAddScene}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
          >
            <Plus className="w-4 h-4 text-brand-400" />
            <span>Add New Scene</span>
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
          >
            <Save className="w-4 h-4 text-emerald-400" />
            <span>Save Draft</span>
          </button>

          <button
            onClick={onProceedToStoryboard}
            className="px-5 py-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 flex items-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Proceed to Storyboard</span>
          </button>
        </div>
      </div>

      {/* Save notification toast */}
      {saveMessage && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Responsive Table of Scenes */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-3 w-14 text-center">#</th>
                <th className="py-3 px-3 min-w-[160px]">Scene Title &amp; Duration</th>
                <th className="py-3 px-3 min-w-[240px]">Narration Script (Teacher Voiceover)</th>
                <th className="py-3 px-3 min-w-[220px]">Visual Description</th>
                <th className="py-3 px-3 min-w-[180px]">On-Screen Text &amp; Formula</th>
                <th className="py-3 px-3 min-w-[200px]">Animation Prompt (Model)</th>
                <th className="py-3 px-3 min-w-[180px]">Subtitle Text</th>
                <th className="py-3 px-3 w-24 text-center">Diagram?</th>
                <th className="py-3 px-3 w-24 text-center">Quiz?</th>
                <th className="py-3 px-3 w-28 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {scenes.map((scene, index) => (
                <tr key={scene.id} className="hover:bg-slate-800/40 transition-colors align-top">
                  {/* Scene Number */}
                  <td className="py-4 px-3 text-center font-bold text-slate-300 bg-slate-950/40">
                    {scene.sceneNumber}
                  </td>

                  {/* Scene Title & Duration */}
                  <td className="py-4 px-3 space-y-2">
                    <input
                      type="text"
                      value={scene.title}
                      onChange={(e) => handleFieldChange(index, 'title', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 font-bold text-white focus:ring-1 focus:ring-brand-500"
                    />
                    <div className="flex items-center space-x-1.5 text-slate-400">
                      <span>Duration:</span>
                      <input
                        type="number"
                        value={scene.duration}
                        onChange={(e) => handleFieldChange(index, 'duration', Number(e.target.value))}
                        className="w-16 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-mono text-center"
                      />
                      <span>s</span>
                    </div>
                  </td>

                  {/* Narration Script */}
                  <td className="py-4 px-3">
                    <textarea
                      rows={3}
                      value={scene.narrationScript}
                      onChange={(e) => handleFieldChange(index, 'narrationScript', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-1 focus:ring-brand-500 resize-none leading-relaxed"
                    />
                  </td>

                  {/* Visual Description */}
                  <td className="py-4 px-3">
                    <textarea
                      rows={3}
                      value={scene.visualDescription}
                      onChange={(e) => handleFieldChange(index, 'visualDescription', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-1 focus:ring-brand-500 resize-none leading-relaxed"
                    />
                  </td>

                  {/* On-Screen Text & Formula */}
                  <td className="py-4 px-3">
                    <input
                      type="text"
                      value={scene.onScreenText}
                      onChange={(e) => handleFieldChange(index, 'onScreenText', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 font-mono font-bold text-brand-300 focus:ring-1 focus:ring-brand-500"
                    />
                  </td>

                  {/* Animation Prompt */}
                  <td className="py-4 px-3">
                    <textarea
                      rows={3}
                      value={scene.animationPrompt}
                      onChange={(e) => handleFieldChange(index, 'animationPrompt', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-300 focus:ring-1 focus:ring-brand-500 resize-none leading-relaxed font-mono text-[11px]"
                    />
                  </td>

                  {/* Subtitle Text */}
                  <td className="py-4 px-3">
                    <textarea
                      rows={3}
                      value={scene.subtitleText}
                      onChange={(e) => handleFieldChange(index, 'subtitleText', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-300 focus:ring-1 focus:ring-brand-500 resize-none leading-relaxed"
                    />
                  </td>

                  {/* Diagram Requirement */}
                  <td className="py-4 px-3 text-center">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={scene.diagramRequirement}
                        onChange={(e) => handleFieldChange(index, 'diagramRequirement', e.target.checked)}
                        className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-700 bg-slate-950"
                      />
                    </label>
                  </td>

                  {/* Quiz Trigger */}
                  <td className="py-4 px-3 text-center">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={scene.quizTrigger}
                        onChange={(e) => handleFieldChange(index, 'quizTrigger', e.target.checked)}
                        className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 border-slate-700 bg-slate-950"
                      />
                    </label>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-3 text-center space-y-1">
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 rounded"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveDown(index)}
                        disabled={index === scenes.length - 1}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 rounded"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleDuplicateScene(index)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-brand-400 rounded"
                        title="Duplicate Scene"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteScene(index)}
                        disabled={scenes.length <= 1}
                        className="p-1.5 bg-slate-800 hover:bg-red-900/50 text-red-400 disabled:opacity-30 rounded"
                        title="Delete Scene"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
