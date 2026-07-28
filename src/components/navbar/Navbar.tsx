'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { OpenSourceApiModal } from '@/components/modals/OpenSourceApiModal';
import {
  Sparkles,
  Video,
  Layers,
  HelpCircle,
  Cpu,
  Zap,
  UserCheck,
  GraduationCap,
  BookOpen,
  Building2,
  ShieldCheck,
  ChevronDown,
  PlusCircle,
  Menu,
  X
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { currentUser, setCurrentRole, apiConfig } = useApp();
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleSwitchToast, setRoleSwitchToast] = useState<string | null>(null);

  const handleRoleChange = (role: 'student' | 'teacher' | 'institution' | 'admin') => {
    setCurrentRole(role);
    setIsRoleDropdownOpen(false);
    const names = {
      student: 'Student (Free Student Plan)',
      teacher: 'Teacher / Creator (Teacher Pro Plan)',
      institution: 'Institution Admin (Team Unlimited)',
      admin: 'Platform Admin (DevOps & AI Master)'
    };
    setRoleSwitchToast(`Switched Role: ${names[role]}`);
    setTimeout(() => setRoleSwitchToast(null), 2500);
  };

  const navLinks = [
    { name: 'Showcase', href: '/showcase', icon: Layers, badge: 'Frame-to-Scroll' },
    { name: 'Dashboard', href: '/dashboard', icon: Video },
    { name: 'Create Lesson', href: '/create', icon: PlusCircle, highlight: true },
    { name: 'Quizzes', href: '/quizzes', icon: HelpCircle },
    { name: 'Admin & GPUs', href: '/admin', icon: Cpu }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Brand Logo */}
            <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-5 h-5 text-white animate-pulse-slow" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black tracking-tight text-white flex items-center space-x-1.5">
                    <span>EduMotion</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
                      AI
                    </span>
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 tracking-wider -mt-1">
                    LESSONFORGE • VIDEO ENGINE
                  </span>
                </div>
              </Link>
            </div>

            {/* Middle: Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                      link.highlight
                        ? 'bg-gradient-to-r from-brand-600/20 to-purple-600/20 text-brand-300 border border-brand-500/30 hover:bg-brand-600/30'
                        : isActive
                        ? 'bg-slate-800/80 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.name}</span>
                    {link.badge && (
                      <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Open-Source APIs CTA & Role Switcher */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Open-Source API button */}
              <button
                onClick={() => setIsApiModalOpen(true)}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-semibold text-slate-200 flex items-center space-x-1.5 transition-colors group"
                title="Configure Open-Source AI API keys (Qwen 3, FLUX Dev, Wan 2.2, XTTS v2, Whisper)"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Open-Source APIs</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </button>

              {/* Role Switcher Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-700/80 hover:border-brand-500/50 rounded-xl text-xs font-medium text-white flex items-center space-x-2 transition-colors"
                >
                  <div className="w-6 h-6 rounded-lg bg-brand-600/20 border border-brand-500/40 flex items-center justify-center text-brand-400 font-bold">
                    {currentUser.role === 'teacher' && <GraduationCap className="w-3.5 h-3.5" />}
                    {currentUser.role === 'student' && <BookOpen className="w-3.5 h-3.5" />}
                    {currentUser.role === 'institution' && <Building2 className="w-3.5 h-3.5" />}
                    {currentUser.role === 'admin' && <ShieldCheck className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-left">
                    <div className="font-bold capitalize">{currentUser.role}</div>
                    <div className="text-[10px] text-slate-400 -mt-0.5">{currentUser.plan}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isRoleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 text-xs">
                    <div className="px-3 py-1.5 border-b border-slate-800 text-[11px] font-semibold text-slate-400">
                      SWIFT DEMO ROLE SWITCHER
                    </div>
                    <button
                      onClick={() => handleRoleChange('teacher')}
                      className={`w-full px-3 py-2 text-left flex items-center space-x-2.5 hover:bg-slate-800 ${
                        currentUser.role === 'teacher' ? 'text-brand-400 font-bold bg-slate-800/50' : 'text-slate-300'
                      }`}
                    >
                      <GraduationCap className="w-4 h-4 text-brand-400" />
                      <div>
                        <div className="font-semibold">Teacher / Creator</div>
                        <div className="text-[10px] text-slate-400">Create videos, lesson plans &amp; quizzes</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleRoleChange('student')}
                      className={`w-full px-3 py-2 text-left flex items-center space-x-2.5 hover:bg-slate-800 ${
                        currentUser.role === 'student' ? 'text-brand-400 font-bold bg-slate-800/50' : 'text-slate-300'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div className="font-semibold">Student</div>
                        <div className="text-[10px] text-slate-400">View lessons, take quizzes &amp; revisions</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleRoleChange('institution')}
                      className={`w-full px-3 py-2 text-left flex items-center space-x-2.5 hover:bg-slate-800 ${
                        currentUser.role === 'institution' ? 'text-brand-400 font-bold bg-slate-800/50' : 'text-slate-300'
                      }`}
                    >
                      <Building2 className="w-4 h-4 text-purple-400" />
                      <div>
                        <div className="font-semibold">Institution Admin</div>
                        <div className="text-[10px] text-slate-400">Team usage, classes &amp; analytics</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleRoleChange('admin')}
                      className={`w-full px-3 py-2 text-left flex items-center space-x-2.5 hover:bg-slate-800 ${
                        currentUser.role === 'admin' ? 'text-brand-400 font-bold bg-slate-800/50' : 'text-slate-300'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="font-semibold">Platform Admin</div>
                        <div className="text-[10px] text-slate-400">GPU workers, open-source APIs &amp; queue</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-2">
              <button
                onClick={() => setIsApiModalOpen(true)}
                className="p-2 bg-slate-900 border border-slate-700 rounded-lg text-amber-400"
              >
                <Zap className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-t border-slate-800 px-4 py-3 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:bg-slate-800 flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Role switch toast banner */}
      {roleSwitchToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-brand-500 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center space-x-2.5 text-xs font-semibold animate-bounce">
          <UserCheck className="w-4 h-4 text-emerald-400" />
          <span>{roleSwitchToast}</span>
        </div>
      )}

      {/* Open-Source API Modal */}
      <OpenSourceApiModal isOpen={isApiModalOpen} onClose={() => setIsApiModalOpen(false)} />
    </>
  );
};
