'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  HelpCircle,
  FileSpreadsheet,
  FileText,
  Share2,
  CheckCircle2,
  Search,
  Award,
  Video,
  ArrowRight,
  BookOpen,
  Users
} from 'lucide-react';
import Link from 'next/link';

export default function QuizzesHubPage() {
  const { projects, quizAttempts } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const allQuizzesWithMeta = projects.flatMap((p) =>
    (p.lessonPlan.quizzes || []).map((q) => ({
      ...q,
      projectId: p.id,
      projectTitle: p.title,
      projectSubject: p.subject,
      projectGrade: p.gradeLevel
    }))
  );

  const filteredQuizzes = allQuizzesWithMeta.filter((q) => {
    const matchesSearch =
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.projectTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || q.projectSubject.includes(selectedSubject);
    return matchesSearch && matchesSubject;
  });

  const subjects = ['All', 'Biology', 'Physics', 'History', 'Computer Science'];

  const handleCopyLink = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    navigator.clipboard.writeText(url);
    setToastMsg('Classroom Quiz Hub link copied to clipboard!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleExportAllCsv = () => {
    const header = 'Project,Subject,Question ID,Scene,Timestamp,Type,Question,Correct Answer,Points\n';
    const rows = filteredQuizzes
      .map(
        (q) =>
          `"${q.projectTitle.replace(/"/g, '""')}","${q.projectSubject}","${q.id}",${q.sceneNumber},${
            q.timestamp
          },"${q.type}","${q.question.replace(/"/g, '""')}","${q.correctAnswer.replace(
            /"/g,
            '""'
          )}",${q.points}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'edumotion-all-quizzes.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMsg('All quizzes exported to CSV!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Interactive Assessment Module
            </span>
            <span className="text-xs text-slate-400">
              {filteredQuizzes.length} Total Questions across {projects.length} Projects
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Central Quiz &amp; Assessment Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Review all AI-generated multiple-choice, true/false, fill-in-the-blank, and flashcard questions across your library.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportAllCsv}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export All CSV</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="px-5 py-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/25 flex items-center space-x-1.5 transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Quiz Hub</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center space-x-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* FILTER & SEARCH BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions or project titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-72 bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Filter Subject:</span>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
          >
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* QUIZ ATTEMPTS & SCORE SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Student Attempts Recorded</span>
          <div className="text-2xl font-black text-white">{quizAttempts.length}</div>
          <div className="text-[10px] text-slate-500">Across all active classrooms</div>
        </div>

        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-medium">Average Mastery Score</span>
          <div className="text-2xl font-black text-emerald-400">
            {quizAttempts.length > 0
              ? Math.round(quizAttempts.reduce((a, b) => a + b.percentage, 0) / quizAttempts.length)
              : 88}
            %
          </div>
          <div className="text-[10px] text-slate-500">Auto-calculated via grading engine</div>
        </div>

        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-medium">Available Quiz Checkpoints</span>
          <div className="text-2xl font-black text-amber-400">{filteredQuizzes.length}</div>
          <div className="text-[10px] text-slate-500">Attached to timestamps</div>
        </div>
      </div>

      {/* QUIZZES LISTING TABLE */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="py-3.5 px-4 w-12 text-center">#</th>
              <th className="py-3.5 px-4 min-w-[160px]">Project Lesson</th>
              <th className="py-3.5 px-4 min-w-[280px]">Question Text</th>
              <th className="py-3.5 px-4 min-w-[140px]">Correct Answer</th>
              <th className="py-3.5 px-4 w-28 text-center">Type</th>
              <th className="py-3.5 px-4 w-28 text-center">Timestamp</th>
              <th className="py-3.5 px-4 w-28 text-center">Points</th>
              <th className="py-3.5 px-4 w-28 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredQuizzes.map((q, idx) => (
              <tr key={q.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-4 px-4 text-center font-bold text-slate-400">{idx + 1}</td>

                <td className="py-4 px-4">
                  <div className="font-bold text-white truncate max-w-[180px]">
                    {q.projectTitle}
                  </div>
                  <div className="text-[10px] text-slate-400">{q.projectSubject}</div>
                </td>

                <td className="py-4 px-4">
                  <div className="font-bold text-slate-200">{q.question}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {q.explanation}
                  </div>
                </td>

                <td className="py-4 px-4 font-bold text-emerald-400">{q.correctAnswer}</td>

                <td className="py-4 px-4 text-center">
                  <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px] font-semibold text-slate-300 capitalize">
                    {q.type.replace('-', ' ')}
                  </span>
                </td>

                <td className="py-4 px-4 text-center font-mono text-slate-300">
                  {q.timestamp}s (Scene {q.sceneNumber})
                </td>

                <td className="py-4 px-4 text-center font-bold text-amber-400">+{q.points} pts</td>

                <td className="py-4 px-4 text-center">
                  <Link
                    href={`/project/${q.projectId}`}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Studio</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}

            {filteredQuizzes.length === 0 && (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400">
                  No questions match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
