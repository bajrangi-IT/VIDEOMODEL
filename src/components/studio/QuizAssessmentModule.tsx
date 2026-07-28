'use client';

import React, { useState } from 'react';
import { Project, QuizQuestion, QuizAttempt } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  HelpCircle,
  Plus,
  Trash2,
  CheckCircle2,
  Download,
  Share2,
  Edit3,
  Play,
  Award,
  Users,
  FileSpreadsheet,
  FileText,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizAssessmentModuleProps {
  project: Project;
  onUpdateQuizzes?: (quizzes: QuizQuestion[]) => void;
}

export const QuizAssessmentModule: React.FC<QuizAssessmentModuleProps> = ({
  project,
  onUpdateQuizzes
}) => {
  const { currentUser, addQuizAttempt, quizAttempts } = useApp();
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(project.lessonPlan.quizzes || []);
  const [activeTab, setActiveTab] = useState<'editor' | 'attempt' | 'analytics'>('editor');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [attemptScore, setAttemptScore] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const projectAttempts = quizAttempts.filter((a) => a.projectId === project.id);

  const handleAddQuestion = () => {
    const newQ: QuizQuestion = {
      id: `quiz-${Date.now()}`,
      sceneNumber: 1,
      timestamp: 45,
      type: 'multiple-choice',
      question: 'New Question: What is the primary function of this concept?',
      options: ['Option A (Correct Answer)', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 'Option A (Correct Answer)',
      explanation: 'Explanation: Option A correctly defines the core mechanism described in Scene 1.',
      points: 10
    };
    const next = [...quizzes, newQ];
    setQuizzes(next);
    if (onUpdateQuizzes) onUpdateQuizzes(next);
  };

  const handleDeleteQuestion = (id: string) => {
    const next = quizzes.filter((q) => q.id !== id);
    setQuizzes(next);
    if (onUpdateQuizzes) onUpdateQuizzes(next);
  };

  const handleUpdateQuestion = (id: string, updated: Partial<QuizQuestion>) => {
    const next = quizzes.map((q) => (q.id === id ? { ...q, ...updated } : q));
    setQuizzes(next);
    if (onUpdateQuizzes) onUpdateQuizzes(next);
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    let total = 0;
    const answersData: { questionId: string; selectedAnswer: string; isCorrect: boolean }[] = [];

    quizzes.forEach((q) => {
      total += q.points;
      const ans = selectedAnswers[q.id] || '';
      const isCorrect = ans.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
      if (isCorrect) score += q.points;
      answersData.push({ questionId: q.id, selectedAnswer: ans, isCorrect });
    });

    const percent = Math.round((score / (total || 1)) * 100);
    setAttemptScore(percent);
    setIsSubmitted(true);

    const newAttempt: QuizAttempt = {
      id: `att-${Date.now()}`,
      projectId: project.id,
      projectTitle: project.title,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      score,
      totalPoints: total,
      percentage: percent,
      submittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      answers: answersData
    };
    addQuizAttempt(newAttempt);

    try {
      if (percent >= 70) {
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
      }
    } catch (e) {}
  };

  const handleExportCsv = () => {
    const header = 'Question ID,Scene,Timestamp (s),Type,Question,Correct Answer,Points\n';
    const rows = quizzes
      .map(
        (q) =>
          `"${q.id}",${q.sceneNumber},${q.timestamp},"${q.type}","${q.question.replace(
            /"/g,
            '""'
          )}","${q.correctAnswer.replace(/"/g, '""')}",${q.points}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.id}-quiz.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMsg('Quiz exported to CSV successfully!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(quizzes, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = `${project.id}-quiz.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMsg('Quiz exported to JSON successfully!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleCopyShareLink = () => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/quizzes` : '';
    navigator.clipboard.writeText(url);
    setToastMsg('Classroom Quiz Invite Link Copied to Clipboard!');
    setTimeout(() => setToastMsg(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              activeTab === 'editor'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Teacher Quiz Editor ({quizzes.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('attempt');
              setIsSubmitted(false);
              setSelectedAnswers({});
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              activeTab === 'attempt'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Play className="w-4 h-4" />
            <span>Student Attempt &amp; Flashcards</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              activeTab === 'analytics'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Score Analytics ({projectAttempts.length})</span>
          </button>
        </div>

        {/* Export & Share buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCsv}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center space-x-1"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleExportJson}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center space-x-1"
          >
            <FileText className="w-3.5 h-3.5 text-brand-400" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={handleCopyShareLink}
            className="px-3 py-1.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center space-x-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Invite Link</span>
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

      {/* TAB 1: TEACHER QUIZ EDITOR */}
      {activeTab === 'editor' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
              AI-Generated &amp; Custom Quiz Questions ({quizzes.length})
            </h4>
            <button
              onClick={handleAddQuestion}
              className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Question</span>
            </button>
          </div>

          {quizzes.map((q, idx) => (
            <div
              key={q.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <select
                    value={q.type}
                    onChange={(e) => handleUpdateQuestion(q.id, { type: e.target.value as any })}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <option value="multiple-choice">Multiple Choice</option>
                    <option value="true-false">True / False</option>
                    <option value="fill-blank">Fill in the Blank</option>
                    <option value="short-answer">Short Answer</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <span>Scene:</span>
                  <input
                    type="number"
                    value={q.sceneNumber}
                    onChange={(e) => handleUpdateQuestion(q.id, { sceneNumber: Number(e.target.value) })}
                    className="w-12 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white text-center font-mono"
                  />
                  <span>Timestamp (s):</span>
                  <input
                    type="number"
                    value={q.timestamp}
                    onChange={(e) => handleUpdateQuestion(q.id, { timestamp: Number(e.target.value) })}
                    className="w-16 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white text-center font-mono"
                  />
                  <span>Points:</span>
                  <input
                    type="number"
                    value={q.points}
                    onChange={(e) => handleUpdateQuestion(q.id, { points: Number(e.target.value) })}
                    className="w-14 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white text-center font-mono"
                  />
                  <button
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="p-1.5 hover:bg-red-900/40 text-red-400 rounded-lg ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Question Text
                </label>
                <input
                  type="text"
                  value={q.question}
                  onChange={(e) => handleUpdateQuestion(q.id, { question: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:ring-1 focus:ring-brand-500"
                />
              </div>

              {/* Options if Multiple Choice */}
              {q.type === 'multiple-choice' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(q.options || ['Option A', 'Option B', 'Option C', 'Option D']).map((opt, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <span className="text-xs font-mono text-slate-500 w-4">{String.fromCharCode(65 + i)}</span>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const nextOpts = [...(q.options || [])];
                          nextOpts[i] = e.target.value;
                          handleUpdateQuestion(q.id, { options: nextOpts });
                        }}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-emerald-400 mb-1">
                    Correct Answer
                  </label>
                  <input
                    type="text"
                    value={q.correctAnswer}
                    onChange={(e) => handleUpdateQuestion(q.id, { correctAnswer: e.target.value })}
                    className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-3 py-2 text-xs font-bold text-emerald-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Explanation (Displayed after attempt)
                  </label>
                  <input
                    type="text"
                    value={q.explanation}
                    onChange={(e) => handleUpdateQuestion(q.id, { explanation: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: STUDENT ATTEMPT & FLASHCARD MODE */}
      {activeTab === 'attempt' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Interactive Lesson Quiz Assessment</h3>
              <p className="text-xs text-slate-400">
                Answer all {quizzes.length} questions below to test your mastery and receive a performance score card.
              </p>
            </div>
            {isSubmitted && (
              <div className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold text-sm shadow-lg">
                Score: {attemptScore}%
              </div>
            )}
          </div>

          <div className="space-y-6">
            {quizzes.map((q, idx) => {
              const userAns = selectedAnswers[q.id] || '';
              const isCorrect = userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                      Question {idx + 1} of {quizzes.length} • {q.points} Points
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      Scene #{q.sceneNumber} ({q.timestamp}s)
                    </span>
                  </div>

                  <p className="text-sm font-bold text-white">{q.question}</p>

                  {/* Options rendering */}
                  {q.type === 'multiple-choice' || q.type === 'true-false' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {(q.options || ['True', 'False']).map((opt, i) => {
                        const isSelected = userAns === opt;
                        return (
                          <button
                            key={i}
                            disabled={isSubmitted}
                            onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                            className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                              isSelected
                                ? 'bg-brand-600/30 border-brand-500 text-white'
                                : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      type="text"
                      disabled={isSubmitted}
                      placeholder="Type your answer here..."
                      value={userAns}
                      onChange={(e) => setSelectedAnswers({ ...selectedAnswers, [q.id]: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
                    />
                  )}

                  {/* Feedback after submission */}
                  {isSubmitted && (
                    <div
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        isCorrect
                          ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                          : 'bg-red-600/20 border-red-500 text-red-300'
                      }`}
                    >
                      <div className="font-bold flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isCorrect
                            ? `Correct! (+${q.points} points)`
                            : `Incorrect. Correct Answer: ${q.correctAnswer}`}
                        </span>
                      </div>
                      <p className="text-[11px] opacity-90">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {!isSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                className="w-full py-3 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-xl transition-all"
              >
                Submit Answers &amp; Calculate Grade
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSelectedAnswers({});
                  setAttemptScore(null);
                }}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl transition-all"
              >
                Retake Quiz
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PERFORMANCE ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Total Attempts</span>
              <div className="text-2xl font-black text-white mt-1">{projectAttempts.length}</div>
            </div>
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Average Score</span>
              <div className="text-2xl font-black text-emerald-400 mt-1">
                {projectAttempts.length > 0
                  ? Math.round(
                      projectAttempts.reduce((a, b) => a + b.percentage, 0) / projectAttempts.length
                    )
                  : 0}
                %
              </div>
            </div>
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Pass Rate (≥ 70%)</span>
              <div className="text-2xl font-black text-brand-400 mt-1">
                {projectAttempts.length > 0
                  ? Math.round(
                      (projectAttempts.filter((a) => a.percentage >= 70).length / projectAttempts.length) *
                        100
                    )
                  : 0}
                %
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400">
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Percentage</th>
                  <th className="py-3 px-4">Submitted At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {projectAttempts.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-white">{att.studentName}</td>
                    <td className="py-3 px-4 text-slate-400">{att.studentEmail}</td>
                    <td className="py-3 px-4 font-mono text-slate-300">
                      {att.score} / {att.totalPoints}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${
                          att.percentage >= 70
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {att.percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono">{att.submittedAt}</td>
                  </tr>
                ))}
                {projectAttempts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No quiz attempts recorded yet. Share the invite link with students!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
