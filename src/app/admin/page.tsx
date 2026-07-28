'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { OpenSourceApiModal } from '@/components/modals/OpenSourceApiModal';
import {
  Cpu,
  Users,
  ShieldCheck,
  HardDrive,
  BarChart3,
  Key,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Zap,
  Server,
  Activity,
  Trash2,
  Edit3,
  Sliders
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { gpuWorkers, apiConfig, updateApiConfig, projects, resetToDemoData } = useApp();
  const [activeTab, setActiveTab] = useState<'workers' | 'api-keys' | 'users' | 'analytics' | 'logs'>('workers');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [localApiConfig, setLocalApiConfig] = useState(apiConfig);

  const handleSaveApiKeysInline = () => {
    updateApiConfig(localApiConfig);
    setToastMsg('Open-Source AI API Keys & Endpoint Configurations Saved successfully!');
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleResetData = () => {
    resetToDemoData();
    setToastMsg('Platform reset to pristine default demo state!');
    setTimeout(() => setToastMsg(null), 3000);
  };

  const sampleUsers = [
    {
      id: 'usr-teacher-sarah',
      name: 'Prof. Sarah Jenkins',
      email: 'sarah.jenkins@stanford.edu',
      role: 'teacher',
      plan: 'Teacher Pro',
      creditsUsed: 42,
      creditsTotal: 100,
      status: 'Active'
    },
    {
      id: 'usr-student-alex',
      name: 'Alex Rivera',
      email: 'alex.rivera@student.edu',
      role: 'student',
      plan: 'Free Student',
      creditsUsed: 12,
      creditsTotal: 25,
      status: 'Active'
    },
    {
      id: 'usr-inst-admin',
      name: 'Dr. Robert Vance',
      email: 'rvance@stanford.edu',
      role: 'institution',
      plan: 'Institution Unlimited',
      creditsUsed: 310,
      creditsTotal: 1000,
      status: 'Active'
    },
    {
      id: 'usr-creator-maya',
      name: 'Maya Lin (EdTech Channel)',
      email: 'maya.lin@creator.ai',
      role: 'teacher',
      plan: 'Teacher Pro',
      creditsUsed: 88,
      creditsTotal: 100,
      status: 'Active'
    }
  ];

  const sampleLogs = [
    {
      id: 'log-101',
      time: '09:14:22 UTC',
      level: 'INFO',
      service: 'FLUX Dev Worker Alpha',
      message: 'Rendered 4 educational diagrams for Project "The Mystery of Photosynthesis" in 6.4s.'
    },
    {
      id: 'log-102',
      time: '09:10:15 UTC',
      level: 'INFO',
      service: 'Wan 2.2 Cinematic Cluster',
      message: 'Completed 60 FPS video synthesis job (Scene #4) - VRAM peak 21.2 GB.'
    },
    {
      id: 'log-103',
      time: '08:58:40 UTC',
      level: 'INFO',
      service: 'Qwen 3 Lesson Planner',
      message: 'Parsed 14-page PDF document and generated 10-column storyboard plan.'
    },
    {
      id: 'log-104',
      time: '08:45:10 UTC',
      level: 'INFO',
      service: 'XTTS v2 Audio Engine',
      message: 'Synthesizing voiceover (Sarah - Friendly Teacher) with 44.1kHz wave output.'
    }
  ];

  const tabs = [
    { id: 'workers', label: '1. GPU Workers & Queue', icon: Cpu },
    { id: 'api-keys', label: '2. Open-Source AI API Keys Hub', icon: Key, highlight: true },
    { id: 'users', label: '3. User & Role Control', icon: Users },
    { id: 'analytics', label: '4. Storage & Usage Analytics', icon: BarChart3 },
    { id: 'logs', label: '5. System & Error Logs', icon: Activity }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Platform Admin Control Center
            </span>
            <span className="text-xs text-slate-400">
              DevOps • AI Workers • Open-Source Key Storage
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            EduMotion AI Infrastructure &amp; Admin
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Monitor NVIDIA RTX 4090 / A100 / H100 GPU clusters, manage open-source API endpoints, and inspect system queues.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleResetData}
            className="px-4 py-2 bg-slate-900 hover:bg-red-900/40 text-slate-300 hover:text-red-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Pristine Demo State</span>
          </button>

          <button
            onClick={() => setIsApiModalOpen(true)}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-lg flex items-center space-x-2 transition-all"
          >
            <Key className="w-4 h-4" />
            <span>Open API Key Modal</span>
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

      {/* TABS BAR */}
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
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/25'
                    : 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: GPU WORKERS & QUEUE STATUS */}
      {activeTab === 'workers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gpuWorkers.map((worker) => (
              <div
                key={worker.id}
                className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-brand-600/20 border border-brand-500/40 text-brand-400 rounded-2xl">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                        ● {worker.status}
                      </span>
                      <h4 className="text-sm font-bold text-white">{worker.name}</h4>
                      <p className="text-[11px] text-slate-400">{worker.gpuType}</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg text-xs font-mono font-bold text-slate-200">
                    {worker.model}
                  </span>
                </div>

                {/* VRAM Meter */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-400">VRAM Usage</span>
                    <span className="text-white font-mono">{worker.vramUsedPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${worker.vramUsedPercent}%` }}
                      className={`h-full ${
                        worker.vramUsedPercent > 80
                          ? 'bg-red-500'
                          : worker.vramUsedPercent > 65
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Worker Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950">
                    <span className="block text-[10px] text-slate-400">Temp</span>
                    <span className="font-mono font-bold text-white">{worker.temperatureCelcius}°C</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950">
                    <span className="block text-[10px] text-slate-400">Active Jobs</span>
                    <span className="font-mono font-bold text-brand-400">{worker.activeJobs}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950">
                    <span className="block text-[10px] text-slate-400">Avg Render</span>
                    <span className="font-mono font-bold text-emerald-400">{worker.avgRenderTimeSec}s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: OPEN-SOURCE AI API KEYS MANAGER ("ADD SPACE FOR ADDING API KEYS...") */}
      {activeTab === 'api-keys' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold">
                    Special Requirement Hub
                  </span>
                  <span className="text-xs text-slate-400">
                    Persistent Browser Session &amp; API Configuration
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-2">
                  Open-Source AI API Key &amp; Custom Server Hub
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
                  Add and store your API keys and custom server URLs for open-source AI models (Qwen 3, FLUX Dev, Wan 2.2, CogVideoX, LTX Video, XTTS v2, Whisper, MusicGen).
                </p>
              </div>

              <button
                onClick={handleSaveApiKeysInline}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl transition-all flex items-center space-x-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save API Config</span>
              </button>
            </div>

            {/* Inline Config Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* Qwen 3 */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-brand-400">
                  <span>1. Qwen 3 Lesson Planner &amp; Script LLM</span>
                  <span className="text-emerald-400">● {localApiConfig.qwen3.provider}</span>
                </div>
                <input
                  type="password"
                  placeholder="API Key / Token (e.g. hf_xxx or Ollama empty)"
                  value={localApiConfig.qwen3.apiKey}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      qwen3: { ...localApiConfig.qwen3, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Endpoint URL (e.g. http://localhost:11434/api/generate)"
                  value={localApiConfig.qwen3.endpoint}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      qwen3: { ...localApiConfig.qwen3, endpoint: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                />
              </div>

              {/* FLUX Dev */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-purple-400">
                  <span>2. FLUX Dev Educational Diagram Engine</span>
                  <span className="text-emerald-400">● {localApiConfig.fluxDev.provider}</span>
                </div>
                <input
                  type="password"
                  placeholder="FLUX Dev API Key / Replicate Token (r8_xxx)"
                  value={localApiConfig.fluxDev.apiKey}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      fluxDev: { ...localApiConfig.fluxDev, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Endpoint URL"
                  value={localApiConfig.fluxDev.endpoint}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      fluxDev: { ...localApiConfig.fluxDev, endpoint: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                />
              </div>

              {/* Video Models */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-blue-400">
                  <span>3. Video Generation Models (LTX / CogVideoX / Wan 2.2)</span>
                  <span className="text-emerald-400">● Ready</span>
                </div>
                <input
                  type="password"
                  placeholder="Wan 2.2 Cinematic API Key / Custom GPU Cluster"
                  value={localApiConfig.wan22.apiKey}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      wan22: { ...localApiConfig.wan22, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="password"
                  placeholder="CogVideoX Education Model Token"
                  value={localApiConfig.cogVideoX.apiKey}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      cogVideoX: { ...localApiConfig.cogVideoX, apiKey: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              {/* TTS & Whisper */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span>4. XTTS v2 Voiceover, Whisper &amp; MusicGen</span>
                  <span className="text-emerald-400">● Ready</span>
                </div>
                <input
                  type="text"
                  placeholder="XTTS v2 Server URL (http://localhost:8020/api/tts)"
                  value={localApiConfig.xttsV2.endpoint}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      xttsV2: { ...localApiConfig.xttsV2, endpoint: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                />
                <input
                  type="text"
                  placeholder="Whisper Subtitle Server URL"
                  value={localApiConfig.whisper.endpoint}
                  onChange={(e) =>
                    setLocalApiConfig({
                      ...localApiConfig,
                      whisper: { ...localApiConfig.whisper, endpoint: e.target.value }
                    })
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: USER & ROLE CONTROL */}
      {activeTab === 'users' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4">User Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Credits Used</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sampleUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-bold text-white">{u.name}</td>
                  <td className="py-3.5 px-4 text-slate-400">{u.email}</td>
                  <td className="py-3.5 px-4 capitalize font-semibold text-brand-400">{u.role}</td>
                  <td className="py-3.5 px-4 text-slate-300">{u.plan}</td>
                  <td className="py-3.5 px-4 font-mono text-white">
                    {u.creditsUsed} / {u.creditsTotal}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-bold">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: STORAGE & USAGE ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <HardDrive className="w-5 h-5 text-purple-400" />
              <span>Storage Usage Distribution</span>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Video MP4 Renders</span>
                <span className="font-mono font-bold text-white">1.4 GB (65%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">FLUX Dev Visual Frames &amp; SVGs</span>
                <span className="font-mono font-bold text-white">0.5 GB (25%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Audio Voiceovers &amp; Subtitles</span>
                <span className="font-mono font-bold text-white">0.2 GB (10%)</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <span>AI Generation Engine Breakdown</span>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Qwen 3 Lesson Planner Jobs</span>
                <span className="font-mono font-bold text-emerald-400">142 calls</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">FLUX Dev Illustration Renders</span>
                <span className="font-mono font-bold text-purple-400">328 images</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Video Renders (Wan 2.2 / CogVideoX / LTX)</span>
                <span className="font-mono font-bold text-brand-400">84 videos</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SYSTEM & ERROR LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 font-mono text-xs space-y-3">
          <div className="text-slate-400 font-bold uppercase tracking-wider pb-2 border-b border-slate-800">
            Real-Time Worker Cluster System Logs
          </div>
          {sampleLogs.map((log) => (
            <div key={log.id} className="flex items-start space-x-3 text-slate-300">
              <span className="text-slate-500 shrink-0">{log.time}</span>
              <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded text-[10px] shrink-0 font-bold">
                {log.level}
              </span>
              <span className="text-brand-400 font-bold shrink-0">[{log.service}]</span>
              <span className="text-slate-200">{log.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* API Key Modal instance for Admin button */}
      <OpenSourceApiModal isOpen={isApiModalOpen} onClose={() => setIsApiModalOpen(false)} />
    </div>
  );
}
