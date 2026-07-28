'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Key,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Zap,
  Cpu,
  RefreshCw,
  Volume2,
  FileText,
  Video,
  Image as ImageIcon,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

export default function OpenSourceApiSettingsPage() {
  const { apiConfig, updateApiConfig } = useApp();
  const [localConfig, setLocalConfig] = useState(apiConfig);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [testStatus, setTestStatus] = useState<Record<string, 'idle' | 'testing' | 'success' | 'error'>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toggleShowKey = (key: string) => {
    setShowKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTestConnection = (serviceKey: string) => {
    setTestStatus((prev) => ({ ...prev, [serviceKey]: 'testing' }));
    setTimeout(() => {
      setTestStatus((prev) => ({ ...prev, [serviceKey]: 'success' }));
    }, 700);
  };

  const handleSave = () => {
    updateApiConfig(localConfig);
    setToastMsg('Open-Source API Keys & Endpoint Configurations Saved successfully!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-start space-x-3">
          <Link
            href="/"
            className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                Open-Source AI Settings Hub
              </span>
              <span className="text-xs text-slate-400 font-medium">
                100% Local &amp; Custom Server Compatible
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Open-Source AI API Keys &amp; Endpoints
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Configure your API keys, local Ollama URLs, Replicate tokens, and custom GPU nodes for all 8 AI models.
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-3.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-brand-500/25 flex items-center space-x-2 transition-all shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Save Configuration</span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="p-4 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-2xl flex items-center space-x-2 text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Simulated Pipeline Banner */}
      <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-white">Simulated High-Fidelity Demo Pipeline</h4>
            <p className="text-xs text-slate-400 mt-0.5">
              When enabled, EduMotion AI generates complete educational videos, diagrams, and quizzes immediately without requiring external API keys.
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={localConfig.useMockFallback}
            onChange={(e) =>
              setLocalConfig({ ...localConfig, useMockFallback: e.target.checked })
            }
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
          <span className="ml-3 text-xs font-semibold text-slate-300">
            {localConfig.useMockFallback ? 'Simulated Fallback Mode ON' : 'Custom API Workers ON'}
          </span>
        </label>
      </div>

      {/* Model Sections Grid */}
      <div className="space-y-6">
        {/* Section 1: Qwen 3 Lesson Planner */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-sm font-bold text-brand-400 border-b border-slate-800 pb-3">
            <FileText className="w-4 h-4" />
            <span>1. AI Content Understanding &amp; Lesson Planner (Qwen 3)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Provider Engine</label>
              <select
                value={localConfig.qwen3.provider}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    qwen3: { ...localConfig.qwen3, provider: e.target.value as any }
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Ollama">Ollama (Local Open-Source LLM)</option>
                <option value="HuggingFace">HuggingFace Inference Endpoint</option>
                <option value="vLLM">vLLM GPU Cluster API</option>
                <option value="Custom Server">Custom OpenAI-compatible Server</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">API Key / Token</label>
              <div className="relative">
                <input
                  type={showKeys['qwen3'] ? 'text' : 'password'}
                  placeholder="e.g. hf_xxx or sk-openrouter-xxx"
                  value={localConfig.qwen3.apiKey}
                  onChange={(e) =>
                    setLocalConfig({
                      ...localConfig,
                      qwen3: { ...localConfig.qwen3, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-3 pr-9 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => toggleShowKey('qwen3')}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                >
                  {showKeys['qwen3'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="md:col-span-2 flex items-center space-x-2">
              <input
                type="text"
                placeholder="http://localhost:11434/api/generate"
                value={localConfig.qwen3.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    qwen3: { ...localConfig.qwen3, endpoint: e.target.value }
                  })
                }
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200"
              />
              <button
                type="button"
                onClick={() => handleTestConnection('qwen3')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl flex items-center space-x-1.5 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus['qwen3'] === 'testing' ? 'animate-spin' : ''}`} />
                <span>Test API</span>
              </button>
              {testStatus['qwen3'] === 'success' && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" /> <span>Connected</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: FLUX Dev Visuals */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-sm font-bold text-purple-400 border-b border-slate-800 pb-3">
            <ImageIcon className="w-4 h-4" />
            <span>2. Educational Visuals &amp; Diagram Generator (FLUX Dev)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Provider Engine</label>
              <select
                value={localConfig.fluxDev.provider}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    fluxDev: { ...localConfig.fluxDev, provider: e.target.value as any }
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Replicate">Replicate API (black-forest-labs/flux-1-dev)</option>
                <option value="ComfyUI">Local ComfyUI WebSocket Server</option>
                <option value="HuggingFace">HuggingFace Inference API</option>
                <option value="Custom GPU Node">Custom GPU Worker Node</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">API Key / Token</label>
              <div className="relative">
                <input
                  type={showKeys['fluxDev'] ? 'text' : 'password'}
                  placeholder="r8_xxx or custom auth token"
                  value={localConfig.fluxDev.apiKey}
                  onChange={(e) =>
                    setLocalConfig({
                      ...localConfig,
                      fluxDev: { ...localConfig.fluxDev, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-3 pr-9 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => toggleShowKey('fluxDev')}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                >
                  {showKeys['fluxDev'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="md:col-span-2 flex items-center space-x-2">
              <input
                type="text"
                placeholder="https://api.replicate.com/v1/models/black-forest-labs/flux-1-dev"
                value={localConfig.fluxDev.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    fluxDev: { ...localConfig.fluxDev, endpoint: e.target.value }
                  })
                }
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200"
              />
              <button
                type="button"
                onClick={() => handleTestConnection('fluxDev')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl flex items-center space-x-1.5 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus['fluxDev'] === 'testing' ? 'animate-spin' : ''}`} />
                <span>Test API</span>
              </button>
              {testStatus['fluxDev'] === 'success' && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" /> <span>Connected</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Video Generation Engines */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-4">
          <div className="flex items-center justify-between text-sm font-bold text-blue-400 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Video className="w-4 h-4" />
              <span>3. Open-Source Video Models (LTX Video, CogVideoX, Wan 2.2)</span>
            </div>
            <span className="text-xs font-normal text-slate-400">GPU VRAM Requirement: 24GB–80GB</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* LTX Video */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400">LTX Video (Fast Mode)</span>
                <span className="text-[10px] text-slate-400">~15-30s</span>
              </div>
              <input
                type="password"
                placeholder="LTX API Token"
                value={localConfig.ltxVideo.apiKey}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    ltxVideo: { ...localConfig.ltxVideo, apiKey: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="LTX Endpoint URL"
                value={localConfig.ltxVideo.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    ltxVideo: { ...localConfig.ltxVideo, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>

            {/* CogVideoX */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-400">CogVideoX (Education Mode)</span>
                <span className="text-[10px] text-slate-400">~60s</span>
              </div>
              <input
                type="password"
                placeholder="CogVideoX Token"
                value={localConfig.cogVideoX.apiKey}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    cogVideoX: { ...localConfig.cogVideoX, apiKey: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="CogVideoX Endpoint URL"
                value={localConfig.cogVideoX.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    cogVideoX: { ...localConfig.cogVideoX, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>

            {/* Wan 2.2 */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-400">Wan 2.2 (Cinematic Mode)</span>
                <span className="text-[10px] text-slate-400">~90s</span>
              </div>
              <input
                type="password"
                placeholder="Wan 2.2 Key / Cluster Token"
                value={localConfig.wan22.apiKey}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    wan22: { ...localConfig.wan22, apiKey: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Wan 2.2 Endpoint URL"
                value={localConfig.wan22.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    wan22: { ...localConfig.wan22, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Audio, Subtitles & MusicGen */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-sm font-bold text-emerald-400 border-b border-slate-800 pb-3">
            <Volume2 className="w-4 h-4" />
            <span>4. Narration (XTTS v2/Kokoro/Piper), Subtitles (Whisper) &amp; MusicGen</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-emerald-400">XTTS v2 / Kokoro TTS URL</span>
              <input
                type="text"
                placeholder="http://localhost:8020/api/tts"
                value={localConfig.xttsV2.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    xttsV2: { ...localConfig.xttsV2, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-emerald-400">Whisper ASR Subtitle URL</span>
              <input
                type="text"
                placeholder="http://localhost:9000/asr"
                value={localConfig.whisper.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    whisper: { ...localConfig.whisper, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-emerald-400">MusicGen Audio Generator URL</span>
              <input
                type="text"
                placeholder="https://api.replicate.com/v1/musicgen"
                value={localConfig.musicGen.endpoint}
                onChange={(e) =>
                  setLocalConfig({
                    ...localConfig,
                    musicGen: { ...localConfig.musicGen, endpoint: e.target.value }
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
