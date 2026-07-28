import React from 'react';
import type { Metadata } from 'next';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/navbar/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduMotion AI | LessonForge — AI Educational Video Engine',
  description:
    'An AI-powered educational video platform that turns PDFs, presentations, notes, and textbook chapters into engaging narrated video lessons, visual explanations, subtitles, quizzes, and scrollable frame animations.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-brand-500 selection:text-white">
        <AppProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <footer className="w-full bg-slate-950 border-t border-slate-900 py-8 text-xs text-slate-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 font-bold text-slate-400">
                <span>EduMotion AI • LessonForge AI Engine</span>
                <span className="px-2 py-0.5 bg-brand-500/10 text-brand-400 border border-brand-500/30 rounded-full text-[10px]">
                  Open-Source AI
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <span>Qwen 3 • FLUX Dev • LTX Video • CogVideoX • Wan 2.2 • XTTS v2 • Whisper • MusicGen</span>
              </div>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
