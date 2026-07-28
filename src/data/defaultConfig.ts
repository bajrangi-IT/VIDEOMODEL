import { GPUWorkerStatus, OpenSourceApiConfig, QuizAttempt, User } from '@/types';

export const DEFAULT_OPEN_SOURCE_API_CONFIG: OpenSourceApiConfig = {
  qwen3: {
    apiKey: '',
    endpoint: 'http://localhost:11434/api/generate',
    provider: 'Ollama',
    enabled: true
  },
  fluxDev: {
    apiKey: '',
    endpoint: 'https://api.replicate.com/v1/models/black-forest-labs/flux-1-dev',
    provider: 'Replicate',
    enabled: true
  },
  ltxVideo: {
    apiKey: '',
    endpoint: 'https://api.replicate.com/v1/models/lightricks/ltx-video',
    enabled: true
  },
  cogVideoX: {
    apiKey: '',
    endpoint: 'https://api.replicate.com/v1/models/thu-ml/cogvideox-5b',
    enabled: true
  },
  wan22: {
    apiKey: '',
    endpoint: 'https://api.wan2-video-engine.org/v1/generate',
    enabled: true
  },
  xttsV2: {
    apiKey: '',
    endpoint: 'http://localhost:8020/api/tts',
    enabled: true
  },
  kokoro: {
    apiKey: '',
    endpoint: 'http://localhost:8880/v1/audio/speech',
    enabled: true
  },
  piper: {
    apiKey: '',
    endpoint: 'http://localhost:5000/api/piper/tts',
    enabled: true
  },
  whisper: {
    apiKey: '',
    endpoint: 'http://localhost:9000/asr',
    enabled: true
  },
  musicGen: {
    apiKey: '',
    endpoint: 'https://api.replicate.com/v1/models/meta/musicgen',
    enabled: true
  },
  useMockFallback: true // Enables instant realistic demo generation out-of-the-box
};

export const MOCK_GPU_WORKERS: GPUWorkerStatus[] = [
  {
    id: 'worker-gpu-01',
    name: 'FLUX Dev Worker Node Alpha',
    model: 'FLUX Dev',
    gpuType: 'NVIDIA RTX 4090 24GB',
    status: 'Online',
    vramUsedPercent: 68,
    temperatureCelcius: 64,
    activeJobs: 2,
    queueLength: 0,
    avgRenderTimeSec: 6.4
  },
  {
    id: 'worker-gpu-02',
    name: 'Wan 2.2 Cinematic Cluster',
    model: 'Wan 2.2',
    gpuType: 'NVIDIA H100 80GB',
    status: 'Online',
    vramUsedPercent: 82,
    temperatureCelcius: 69,
    activeJobs: 4,
    queueLength: 1,
    avgRenderTimeSec: 42.0
  },
  {
    id: 'worker-gpu-03',
    name: 'CogVideoX Education Worker',
    model: 'CogVideoX',
    gpuType: 'NVIDIA A100 80GB',
    status: 'Online',
    vramUsedPercent: 54,
    temperatureCelcius: 61,
    activeJobs: 1,
    queueLength: 0,
    avgRenderTimeSec: 28.5
  },
  {
    id: 'worker-gpu-04',
    name: 'LTX Video Fast Node',
    model: 'LTX Video',
    gpuType: 'NVIDIA RTX 4090 24GB',
    status: 'Online',
    vramUsedPercent: 41,
    temperatureCelcius: 58,
    activeJobs: 1,
    queueLength: 0,
    avgRenderTimeSec: 14.2
  },
  {
    id: 'worker-audio-05',
    name: 'XTTS v2 / Kokoro / Whisper Server',
    model: 'XTTS v2 / Whisper',
    gpuType: 'CPU Node (16 Cores)',
    status: 'Online',
    vramUsedPercent: 25,
    temperatureCelcius: 45,
    activeJobs: 3,
    queueLength: 0,
    avgRenderTimeSec: 2.1
  }
];

export const MOCK_USERS: Record<string, User> = {
  teacher: {
    id: 'usr-teacher-sarah',
    name: 'Prof. Sarah Jenkins',
    email: 'sarah.jenkins@stanford.edu',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    institution: 'Stanford High & Academy',
    plan: 'Teacher Pro',
    creditsUsed: 42,
    creditsTotal: 100,
    createdAt: '2026-03-15'
  },
  student: {
    id: 'usr-student-alex',
    name: 'Alex Rivera',
    email: 'alex.rivera@student.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
    institution: 'Stanford High & Academy',
    plan: 'Free Student',
    creditsUsed: 12,
    creditsTotal: 25,
    createdAt: '2026-05-10'
  },
  institution: {
    id: 'usr-inst-admin',
    name: 'Dr. Robert Vance (Dean)',
    email: 'rvance@stanford.edu',
    role: 'institution',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    institution: 'Stanford High & Academy',
    plan: 'Institution Unlimited',
    creditsUsed: 310,
    creditsTotal: 1000,
    createdAt: '2026-01-12'
  },
  admin: {
    id: 'usr-platform-admin',
    name: 'DevOps & AI Admin',
    email: 'admin@edumotion.ai',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    institution: 'EduMotion AI Platform',
    plan: 'Platform Admin',
    creditsUsed: 890,
    creditsTotal: 99999,
    createdAt: '2026-01-01'
  }
};

export const MOCK_QUIZ_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'att-001',
    projectId: 'proj-photosynthesis-101',
    projectTitle: 'The Mystery of Photosynthesis',
    studentName: 'Alex Rivera',
    studentEmail: 'alex.rivera@student.edu',
    score: 35,
    totalPoints: 40,
    percentage: 87.5,
    submittedAt: '2026-07-28 08:50',
    answers: [
      { questionId: 'quiz-1', selectedAnswer: 'In the thylakoid membrane (Grana)', isCorrect: true },
      { questionId: 'quiz-2', selectedAnswer: 'C6H12O6 (Glucose)', isCorrect: true },
      { questionId: 'quiz-3', selectedAnswer: 'False', isCorrect: true },
      { questionId: 'quiz-4', selectedAnswer: 'They absorb green light', isCorrect: false }
    ]
  },
  {
    id: 'att-002',
    projectId: 'proj-photosynthesis-101',
    projectTitle: 'The Mystery of Photosynthesis',
    studentName: 'Maya Lin',
    studentEmail: 'maya.lin@student.edu',
    score: 40,
    totalPoints: 40,
    percentage: 100,
    submittedAt: '2026-07-28 09:12',
    answers: [
      { questionId: 'quiz-1', selectedAnswer: 'In the thylakoid membrane (Grana)', isCorrect: true },
      { questionId: 'quiz-2', selectedAnswer: 'C6H12O6 (Glucose)', isCorrect: true },
      { questionId: 'quiz-3', selectedAnswer: 'False', isCorrect: true },
      { questionId: 'quiz-4', selectedAnswer: 'Chlorophyll reflects green wavelengths while absorbing blue and red', isCorrect: true }
    ]
  },
  {
    id: 'att-003',
    projectId: 'proj-quantum-qubits',
    projectTitle: 'Quantum Superposition & Qubits',
    studentName: 'Samir Patel',
    studentEmail: 'samir.p@student.edu',
    score: 10,
    totalPoints: 10,
    percentage: 100,
    submittedAt: '2026-07-27 16:20',
    answers: [
      { questionId: 'quiz-q-1', selectedAnswer: '1', isCorrect: true }
    ]
  }
];
