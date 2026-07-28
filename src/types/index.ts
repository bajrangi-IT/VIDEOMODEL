export type UserRole = 'student' | 'teacher' | 'institution' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  institution?: string;
  plan: 'Free Student' | 'Teacher Pro' | 'Institution Unlimited' | 'Platform Admin';
  creditsUsed: number;
  creditsTotal: number;
  createdAt: string;
}

export type ProjectStatus =
  | 'Draft'
  | 'Processing content'
  | 'Creating lesson plan'
  | 'Generating images'
  | 'Generating video scenes'
  | 'Generating narration'
  | 'Creating subtitles'
  | 'Rendering final video'
  | 'Completed'
  | 'Failed'
  | 'Cancelled';

export type VideoMode = 'Fast Mode' | 'Education Mode' | 'Cinematic Mode';

export type VisualStyle =
  | 'Educational whiteboard'
  | 'Animated infographic'
  | '2D explainer animation'
  | 'Realistic cinematic style'
  | 'Cartoon/child-friendly style'
  | 'Scientific diagram style'
  | 'Minimal presentation style'
  | 'Classroom teaching style'
  | 'Corporate training style'
  | 'Historical/documentary style';

export type NarrationEngine = 'XTTS v2' | 'Kokoro' | 'Piper';

export type VoiceTone =
  | 'Friendly teacher'
  | 'Professional instructor'
  | 'Energetic presenter'
  | 'Calm narrator'
  | 'Child-friendly voice';

export type AspectRatio = '16:9' | '9:16' | '1:1';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface QuizQuestion {
  id: string;
  sceneNumber: number;
  timestamp: number; // in seconds
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'short-answer' | 'match-following';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface SceneFrame {
  frameIndex: number;
  timestamp: number; // in seconds
  title: string;
  caption: string;
  diagramSvg: string;
  formulaText?: string;
  highlightKeyword?: string;
}

export interface Scene {
  id: string;
  sceneNumber: number;
  title: string;
  duration: number; // in seconds
  narrationScript: string;
  visualDescription: string;
  onScreenText: string;
  diagramRequirement: boolean;
  animationPrompt: string;
  subtitleText: string;
  quizTrigger: boolean;
  visualStyle: VisualStyle;
  imageUrl: string;
  videoClipUrl?: string;
  audioUrl?: string;
  status: 'Ready' | 'Generating' | 'Completed';
  frames?: SceneFrame[];
}

export interface LessonPlan {
  topicSummary: string;
  keyConcepts: string[];
  importantDefinitions: { term: string; definition: string }[];
  learningObjectives: string[];
  chapterBreakdown: { chapter: string; summary: string; estimatedMinutes: number }[];
  suggestedLessonStructure: string;
  scriptForNarration: string;
  revisionNotes: string;
  importantFormulas: string[];
  scenes: Scene[];
  quizzes: QuizQuestion[];
}

export interface Project {
  id: string;
  title: string;
  subject: string;
  chapterTitle: string;
  gradeLevel: string;
  learningObjectives: string[];
  preferredLanguage: string;
  duration: string; // e.g. "3 minutes"
  narrationVoice: string;
  narrationTone: VoiceTone;
  narrationEngine: NarrationEngine;
  videoStyle: VisualStyle;
  aspectRatio: AspectRatio;
  difficultyLevel: DifficultyLevel;
  videoMode: VideoMode;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl: string;
  lessonPlan: LessonPlan;
  subtitlesSrt: string;
  subtitlesVtt: string;
  totalDurationSeconds: number;
  progressPercent: number;
  currentStepMessage?: string;
}

export interface OpenSourceApiConfig {
  qwen3: {
    apiKey: string;
    endpoint: string;
    provider: 'Ollama' | 'HuggingFace' | 'vLLM' | 'Custom Server';
    enabled: boolean;
  };
  fluxDev: {
    apiKey: string;
    endpoint: string;
    provider: 'Replicate' | 'HuggingFace' | 'ComfyUI' | 'Custom GPU Node';
    enabled: boolean;
  };
  ltxVideo: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  cogVideoX: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  wan22: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  xttsV2: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  kokoro: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  piper: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  whisper: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  musicGen: {
    apiKey: string;
    endpoint: string;
    enabled: boolean;
  };
  useMockFallback: boolean;
}

export interface GPUWorkerStatus {
  id: string;
  name: string;
  model: 'FLUX Dev' | 'Wan 2.2' | 'CogVideoX' | 'LTX Video' | 'XTTS v2 / Whisper';
  gpuType: 'NVIDIA RTX 4090 24GB' | 'NVIDIA A100 80GB' | 'NVIDIA H100 80GB' | 'CPU Node (16 Cores)';
  status: 'Online' | 'Busy' | 'Offline' | 'Maintenance';
  vramUsedPercent: number;
  temperatureCelcius: number;
  activeJobs: number;
  queueLength: number;
  avgRenderTimeSec: number;
}

export interface QuizAttempt {
  id: string;
  projectId: string;
  projectTitle: string;
  studentName: string;
  studentEmail: string;
  score: number;
  totalPoints: number;
  percentage: number;
  submittedAt: string;
  answers: { questionId: string; selectedAnswer: string; isCorrect: boolean }[];
}
