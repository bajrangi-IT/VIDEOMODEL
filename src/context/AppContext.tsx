'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  UserRole,
  Project,
  OpenSourceApiConfig,
  GPUWorkerStatus,
  QuizAttempt
} from '@/types';
import { MOCK_PROJECTS } from '@/data/mockProjects';
import {
  DEFAULT_OPEN_SOURCE_API_CONFIG,
  MOCK_GPU_WORKERS,
  MOCK_USERS,
  MOCK_QUIZ_ATTEMPTS
} from '@/data/defaultConfig';

interface AppContextType {
  currentUser: User;
  setCurrentRole: (role: UserRole) => void;
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  apiConfig: OpenSourceApiConfig;
  updateApiConfig: (config: Partial<OpenSourceApiConfig>) => void;
  gpuWorkers: GPUWorkerStatus[];
  quizAttempts: QuizAttempt[];
  addQuizAttempt: (attempt: QuizAttempt) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  resetToDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS.teacher);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [apiConfig, setApiConfig] = useState<OpenSourceApiConfig>(DEFAULT_OPEN_SOURCE_API_CONFIG);
  const [gpuWorkers, setGpuWorkers] = useState<GPUWorkerStatus[]>(MOCK_GPU_WORKERS);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(MOCK_QUIZ_ATTEMPTS);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('edumotion_role') as UserRole | null;
      if (storedRole && MOCK_USERS[storedRole]) {
        setCurrentUser(MOCK_USERS[storedRole]);
      }
      const storedProjects = localStorage.getItem('edumotion_projects');
      if (storedProjects) {
        const parsed = JSON.parse(storedProjects);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
        }
      }
      const storedApiConfig = localStorage.getItem('edumotion_api_config');
      if (storedApiConfig) {
        setApiConfig({ ...DEFAULT_OPEN_SOURCE_API_CONFIG, ...JSON.parse(storedApiConfig) });
      }
      const storedAttempts = localStorage.getItem('edumotion_quiz_attempts');
      if (storedAttempts) {
        const parsedAttempts = JSON.parse(storedAttempts);
        if (Array.isArray(parsedAttempts)) {
          setQuizAttempts(parsedAttempts);
        }
      }
    } catch (e) {
      console.error('Error loading from localStorage:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save changes to localStorage after initial load
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('edumotion_role', currentUser.role);
      localStorage.setItem('edumotion_projects', JSON.stringify(projects));
      localStorage.setItem('edumotion_api_config', JSON.stringify(apiConfig));
      localStorage.setItem('edumotion_quiz_attempts', JSON.stringify(quizAttempts));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  }, [currentUser, projects, apiConfig, quizAttempts, isLoaded]);

  const setCurrentRole = (role: UserRole) => {
    const nextUser = MOCK_USERS[role];
    if (nextUser) {
      setCurrentUser(nextUser);
    }
  };

  const addProject = (newProj: Project) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  const updateProject = (id: string, updated: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newObj = { ...p, ...updated, updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') };
          return newObj;
        }
        return p;
      })
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const duplicateProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const duplicated: Project = {
      ...target,
      id: `proj-${Date.now()}`,
      title: `${target.title} (Copy)`,
      status: 'Draft',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setProjects((prev) => [duplicated, ...prev]);
  };

  const updateApiConfig = (newConfig: Partial<OpenSourceApiConfig>) => {
    setApiConfig((prev) => ({
      ...prev,
      ...newConfig
    }));
  };

  const addQuizAttempt = (attempt: QuizAttempt) => {
    setQuizAttempts((prev) => [attempt, ...prev]);
  };

  const resetToDemoData = () => {
    setProjects(MOCK_PROJECTS);
    setApiConfig(DEFAULT_OPEN_SOURCE_API_CONFIG);
    setQuizAttempts(MOCK_QUIZ_ATTEMPTS);
    localStorage.removeItem('edumotion_projects');
    localStorage.removeItem('edumotion_api_config');
    localStorage.removeItem('edumotion_quiz_attempts');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentRole,
        projects,
        addProject,
        updateProject,
        deleteProject,
        duplicateProject,
        apiConfig,
        updateApiConfig,
        gpuWorkers,
        quizAttempts,
        addQuizAttempt,
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,
        resetToDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
