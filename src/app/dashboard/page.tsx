'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  Video,
  PlusCircle,
  FileText,
  Upload,
  HelpCircle,
  Search,
  Filter,
  Copy,
  Trash2,
  Folder,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  BarChart3,
  HardDrive,
  Cpu,
  Layers,
  Wand2
} from 'lucide-react';

export default function DashboardPage() {
  const {
    currentUser,
    projects,
    deleteProject,
    duplicateProject,
    quizAttempts,
    activeFilter,
    setActiveFilter,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedMode, setSelectedMode] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'duration'>('newest');
  const [activeFolder, setActiveFolder] = useState<string>('All Folders');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Stats calculation
  const totalProjects = projects.length;
  const completedProjects = projects.filter((p) => p.status === 'Completed').length;
  const inProgressProjects = projects.filter((p) => p.status !== 'Completed' && p.status !== 'Draft').length;
  const storageUsedGB = (projects.length * 0.42).toFixed(1); // simulated storage
  const avgQuizScore =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((a, b) => a + b.percentage, 0) / quizAttempts.length)
      : 88;

  // Filter and sort projects
  const filteredProjects = projects
    .filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSubject = selectedSubject === 'All' || p.subject.includes(selectedSubject);
      const matchesMode = selectedMode === 'All' || p.videoMode === selectedMode;
      const matchesFolder =
        activeFolder === 'All Folders' ||
        (activeFolder === 'Biology 101' && p.subject.includes('Biology')) ||
        (activeFolder === 'Physics & AI' &&
          (p.subject.includes('Physics') || p.subject.includes('Computer'))) ||
        (activeFolder === 'World History' && p.subject.includes('History'));

      return matchesSearch && matchesSubject && matchesMode && matchesFolder;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === 'oldest') return a.createdAt.localeCompare(b.createdAt);
      if (sortBy === 'duration') return b.totalDurationSeconds - a.totalDurationSeconds;
      return 0;
    });

  const handleDelete = (id: string, title: string) => {
    deleteProject(id);
    setToastMsg(`Deleted project "${title}" from your library.`);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleDuplicate = (id: string, title: string) => {
    duplicateProject(id);
    setToastMsg(`Duplicated project "${title}" into your library.`);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const folders = ['All Folders', 'Biology 101', 'Physics & AI', 'World History'];
  const subjects = ['All', 'Biology', 'Physics', 'History', 'Computer Science'];
  const modes = ['All', 'Fast Mode', 'Education Mode', 'Cinematic Mode'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome & Role Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-brand-600/20 text-brand-400 border border-brand-500/30 rounded-full capitalize">
              Role: {currentUser.role}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Plan: {currentUser.plan} • Institution: {currentUser.institution}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Manage your AI educational video projects, lesson plans, interactive quizzes, and storage library.
          </p>
        </div>

        <Link
          href="/create"
          className="px-6 py-3.5 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-brand-500/25 flex items-center space-x-2 transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New AI Lesson</span>
        </Link>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* STATS OVERVIEW CARDS (Section 11 requirement) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Total Projects</span>
            <Video className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-2xl font-black text-white">{totalProjects}</div>
          <div className="text-[10px] text-slate-500">100% synced locally</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Completed Videos</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{completedProjects}</div>
          <div className="text-[10px] text-slate-500">Ready for MP4 export</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>In Progress / Queue</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{inProgressProjects}</div>
          <div className="text-[10px] text-slate-500">GPU worker status: Online</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Storage Used</span>
            <HardDrive className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300">{storageUsedGB} GB</div>
          <div className="text-[10px] text-slate-500">100 GB Cloud Limit</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Quiz Pass Rate</span>
            <BarChart3 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-blue-300">{avgQuizScore}%</div>
          <div className="text-[10px] text-slate-500">Across student attempts</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Generation Quota</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {currentUser.creditsUsed} / {currentUser.creditsTotal}
          </div>
          <div className="text-[10px] text-slate-500">Credits available</div>
        </div>
      </div>

      {/* QUICK ACTIONS BAR (Section 11 requirement) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Quick Actions &amp; Input Methods
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/create?mode=pdf"
            className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-brand-500 transition-all flex items-center space-x-3 group"
          >
            <div className="p-3 bg-brand-600/20 text-brand-400 rounded-xl group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white group-hover:text-brand-300">
                Upload PDF / PPTX
              </div>
              <div className="text-[11px] text-slate-400">Convert textbook or presentation</div>
            </div>
          </Link>

          <Link
            href="/create?mode=notes"
            className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-purple-500 transition-all flex items-center space-x-3 group"
          >
            <div className="p-3 bg-purple-600/20 text-purple-400 rounded-xl group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white group-hover:text-purple-300">
                Paste Notes / Prompt
              </div>
              <div className="text-[11px] text-slate-400">Create from YouTube-style topic</div>
            </div>
          </Link>

          <Link
            href="/quizzes"
            className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500 transition-all flex items-center space-x-3 group"
          >
            <div className="p-3 bg-amber-600/20 text-amber-400 rounded-xl group-hover:scale-110 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white group-hover:text-amber-300">
                Generate Interactive Quiz
              </div>
              <div className="text-[11px] text-slate-400">Multiple-choice &amp; flashcards</div>
            </div>
          </Link>

          <Link
            href="/showcase"
            className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500 transition-all flex items-center space-x-3 group"
          >
            <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white group-hover:text-emerald-300">
                Scrollable Lesson Viewer
              </div>
              <div className="text-[11px] text-slate-400">Explore frame animation demo</div>
            </div>
          </Link>
        </div>
      </div>

      {/* PROJECT LIBRARY & FOLDER MANAGEMENT (Section 12 requirement) */}
      <div className="space-y-4">
        {/* Top filter and search bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
          {/* Folders selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {folders.map((f) => {
              const isSelected = activeFolder === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFolder(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                    isSelected
                      ? 'bg-slate-800 text-white border border-brand-500/50'
                      : 'bg-slate-950/60 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  <Folder className={`w-3.5 h-3.5 ${isSelected ? 'text-brand-400' : 'text-slate-500'}`} />
                  <span>{f}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input & Sort dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects by title, subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-56 bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-300"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  Subject: {sub}
                </option>
              ))}
            </select>

            <select
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-300"
            >
              {modes.map((m) => (
                <option key={m} value={m}>
                  Mode: {m}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold text-white"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="duration">Sort: Longest Duration</option>
            </select>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group transition-all"
            >
              {/* Thumbnail header */}
              <div className="relative w-full h-44 bg-slate-950 overflow-hidden">
                <img
                  src={proj.thumbnailUrl}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-full text-[11px] font-bold text-white flex items-center space-x-1">
                    <Video className="w-3 h-3 text-brand-400" />
                    <span>{proj.videoMode}</span>
                  </span>

                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-[10px] font-bold">
                    {proj.status}
                  </span>
                </div>

                {/* Bottom title inside thumbnail */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg font-mono font-bold text-slate-200">
                    Duration: {proj.duration}
                  </span>
                  <span className="px-2.5 py-1 bg-purple-900/80 backdrop-blur-md rounded-lg font-bold text-purple-200">
                    {proj.lessonPlan.scenes.length} Scenes
                  </span>
                </div>
              </div>

              {/* Project content */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>{proj.subject}</span>
                    <span>{proj.gradeLevel}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-brand-300 transition-colors line-clamp-2">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {proj.chapterTitle} • {proj.narrationVoice}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500">
                    Updated: {proj.updatedAt}
                  </span>

                  {/* Actions button group */}
                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => handleDuplicate(proj.id, proj.title)}
                      className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
                      title="Duplicate project"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDelete(proj.id, proj.title)}
                      className="p-2 bg-slate-800 hover:bg-red-900/40 text-slate-300 hover:text-red-400 rounded-xl transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <Link
                      href={`/project/${proj.id}`}
                      className="px-3.5 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center space-x-1"
                    >
                      <span>Open Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="md:col-span-3 py-16 text-center bg-slate-900/40 border border-slate-800 rounded-3xl space-y-3">
              <Video className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-bold text-white">No educational projects match your filter</h3>
              <p className="text-xs text-slate-400">
                Try adjusting your search keywords or create a new lesson project.
              </p>
              <Link
                href="/create"
                className="inline-block px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl shadow-lg"
              >
                Create New Lesson
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
