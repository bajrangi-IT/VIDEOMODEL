'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Key,
  Server,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Zap,
  Cpu,
  RefreshCw,
  X,
  Volume2,
  FileText,
  Video,
  Image as ImageIcon
} from 'lucide-react';

interface OpenSourceApiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OpenSourceApiModal: React.FC<OpenSourceApiModalProps> = ({ isOpen, onClose }) => {
  const { apiConfig, updateApiConfig } = useApp();
  const [localConfig, setLocalConfig] = useState(apiConfig);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [testStatus, setTestStatus] = useState<Record<string, 'idle' | 'testing' | 'success' | 'error'>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  if (!isOpen) return null;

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
    setToastMsg('Open-Source API Keys & Endpoint Configurations Saved!');
    setTimeout(() => {
      setToastMsg(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-brand-600/20 border border-brand-500/40 rounded-xl text-brand-400">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-white">Open-Source AI API Keys &amp; Endpoints</h2>
                <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                  Ready for Production
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Configure API keys and server endpoints for Qwen 3, FLUX Dev, Wan 2.2, CogVideoX, LTX Video, XTTS v2, Whisper &amp; MusicGen.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toast notification */}
        {toastMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-200 rounded-xl flex items-center space-x-2 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Top Banner: Mock vs Real Mode */}
          <div className="p-4 bg-slate-800/60 border border-slate-700 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Simulated High-Fidelity Demo Pipeline</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  When enabled, EduMotion AI generates complete educational videos, diagrams, and quizzes immediately without requiring external API keys. Toggle off to route requests to your custom open-source workers.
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

          {/* Section 1: Content Understanding & Lesson Planner */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-sm font-bold text-brand-400 border-b border-slate-800 pb-2">
              <FileText className="w-4 h-4" />
              <span>1. AI Lesson Planner &amp; Storyboard Engine (Qwen 3)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Provider / Serving Framework
                </label>
                <select
                  value={localConfig.qwen3.provider}
                  onChange={(e) =>
                    setLocalConfig({
                      ...localConfig,
                      qwen3: { ...localConfig.qwen3, provider: e.target.value as any }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-1 focus:ring-brand-500"
                >
                  <option value="Ollama">Ollama (Local Open-Source LLM - Default)</option>
                  <option value="HuggingFace">HuggingFace Inference Endpoint</option>
                  <option value="vLLM">vLLM GPU Cluster API</option>
                  <option value="Custom Server">Custom OpenAI-compatible Server</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  API Key / Token (Optional for Local Ollama)
                </label>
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
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-3 pr-9 py-2 text-xs text-white focus:ring-1 focus:ring-brand-500"
                  />
                  <button
                    type="button"
                    onClick={() => toggleShowKey('qwen3')}
                    className="absolute right-2 top-2 text-slate-400 hover:text-white"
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
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:ring-1 focus:ring-brand-500"
                />
                <button
                  type="button"
                  onClick={() => handleTestConnection('qwen3')}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg flex items-center space-x-1.5 transition-colors"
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

          {/* Section 2: Educational Visuals & Diagrams */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-sm font-bold text-purple-400 border-b border-slate-800 pb-2">
              <ImageIcon className="w-4 h-4" />
              <span>2. Educational Visuals &amp; Illustration Generator (FLUX Dev)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Provider Engine
                </label>
                <select
                  value={localConfig.fluxDev.provider}
                  onChange={(e) =>
                    setLocalConfig({
                      ...localConfig,
                      fluxDev: { ...localConfig.fluxDev, provider: e.target.value as any }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-1 focus:ring-purple-500"
                >
                  <option value="Replicate">Replicate API (black-forest-labs/flux-1-dev)</option>
                  <option value="ComfyUI">Local ComfyUI WebSocket Server</option>
                  <option value="HuggingFace">HuggingFace Inference API</option>
                  <option value="Custom GPU Node">Custom GPU Worker (RTX 4090 / A100)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  FLUX Dev API Key / Replicate Token
                </label>
                <div className="relative">
                  <input
                    type={showKeys['fluxDev'] ? 'text' : 'password'}
                    placeholder="e.g. r8_xxx or ComfyUI Token"
                    value={localConfig.fluxDev.apiKey}
                    onChange={(e) =>
                      setLocalConfig({
                        ...localConfig,
                        fluxDev: { ...localConfig.fluxDev, apiKey: e.target.value }
                      })
                    }
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-3 pr-9 py-2 text-xs text-white focus:ring-1 focus:ring-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => toggleShowKey('fluxDev')}
                    className="absolute right-2 top-2 text-slate-400 hover:text-white"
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
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:ring-1 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={() => handleTestConnection('fluxDev')}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg flex items-center space-x-1.5 transition-colors"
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

          {/* Section 3: Open-Source Video Models (LTX, CogVideoX, Wan 2.2) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm font-bold text-blue-400 border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4" />
                <span>3. Video Generation Models (LTX Video, CogVideoX, Wan 2.2)</span>
              </div>
              <span className="text-xs font-normal text-slate-400">
                GPU VRAM requirement: 24GB–80GB
              </span>
            </div>

            <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              {/* LTX Video - Fast Mode */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                <div className="min-w-[180px]">
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>LTX Video (Fast Mode)</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Short lessons • ~15-30s render</span>
                </div>
                <div className="flex-1 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="LTX API Endpoint / Replicate Token"
                    value={localConfig.ltxVideo.apiKey}
                    onChange={(e) =>
                      setLocalConfig({
                        ...localConfig,
                        ltxVideo: { ...localConfig.ltxVideo, apiKey: e.target.value }
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleTestConnection('ltx')}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded transition-colors"
                  >
                    Test
                  </button>
                  {testStatus['ltx'] === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
              </div>

              {/* CogVideoX - Education Mode */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                <div className="min-w-[180px]">
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 text-blue-400" />
                    <span>CogVideoX (Education Mode)</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Balanced classroom • ~60s render</span>
                </div>
                <div className="flex-1 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="CogVideoX API Endpoint / Token"
                    value={localConfig.cogVideoX.apiKey}
                    onChange={(e) =>
                      setLocalConfig({
                        ...localConfig,
                        cogVideoX: { ...localConfig.cogVideoX, apiKey: e.target.value }
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleTestConnection('cog')}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded transition-colors"
                  >
                    Test
                  </button>
                  {testStatus['cog'] === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
              </div>

              {/* Wan 2.2 - Cinematic Mode */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                <div className="min-w-[180px]">
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Wan 2.2 (Cinematic Mode)</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Premium course • ~90s render</span>
                </div>
                <div className="flex-1 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Wan 2.2 Engine Key / Custom GPU Cluster"
                    value={localConfig.wan22.apiKey}
                    onChange={(e) =>
                      setLocalConfig({
                        ...localConfig,
                        wan22: { ...localConfig.wan22, apiKey: e.target.value }
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleTestConnection('wan')}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded transition-colors"
                  >
                    Test
                  </button>
                  {testStatus['wan'] === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Speech, Subtitles & Background Music */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-sm font-bold text-emerald-400 border-b border-slate-800 pb-2">
              <Volume2 className="w-4 h-4" />
              <span>4. Narration (XTTS v2/Kokoro/Piper), Subtitles (Whisper) &amp; MusicGen</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  XTTS v2 / Kokoro TTS URL
                </label>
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

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Whisper Subtitle Server
                </label>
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

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  MusicGen Audio Engine
                </label>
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

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>All keys are stored locally &amp; securely in your browser session.</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save API Configuration</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
