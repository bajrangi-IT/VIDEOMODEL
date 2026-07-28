'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SceneFrame, QuizQuestion } from '@/types';
import { MOCK_SVG_DIAGRAMS } from '@/data/mockSvgDiagrams';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  HelpCircle,
  Download,
  Share2,
  CheckCircle2,
  Maximize2,
  RefreshCw,
  Film,
  Volume2
} from 'lucide-react';

interface FrameScrollableAnimationProps {
  title?: string;
  subtitle?: string;
  frames?: SceneFrame[];
  quizzes?: QuizQuestion[];
  showExportButton?: boolean;
}

const DEFAULT_FRAMES: SceneFrame[] = [
  {
    frameIndex: 1,
    timestamp: 5,
    title: '1. Forest Canopy Light Absorption',
    caption: 'Every square meter of rainforest leaf absorbs up to 1,000 Watts of solar radiation from sunlight beams.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: 'Photon Energy: E = hν',
    highlightKeyword: 'Solar Radiation'
  },
  {
    frameIndex: 2,
    timestamp: 15,
    title: '2. Leaf Cell Magnification (1,000x)',
    caption: 'Zooming 1,000x into the leaf epidermis reveals millions of plant cells packed with green chloroplasts.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: 'Epidermal Cells & Chloroplasts',
    highlightKeyword: 'Chloroplasts'
  },
  {
    frameIndex: 3,
    timestamp: 30,
    title: '3. Stomatal Atmospheric Intake',
    caption: 'Microscopic pores called stomata open during daylight to inhale atmospheric Carbon Dioxide (CO₂).',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: 'CO₂ Intake & O₂ Gas Exchange',
    highlightKeyword: 'Stomata'
  },
  {
    frameIndex: 4,
    timestamp: 50,
    title: '4. The Chloroplast Double Membrane',
    caption: 'The chloroplast is protected by an outer and inner membrane enclosing the aqueous stroma fluid.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
    formulaText: 'Outer & Inner Membrane Barrier',
    highlightKeyword: 'Stroma'
  },
  {
    frameIndex: 5,
    timestamp: 75,
    title: '5. Granum Thylakoid Solar Towers',
    caption: 'Thylakoids are stacked like high-efficiency solar panels to maximize the surface area exposed to sunlight.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
    formulaText: 'Granum = Stacked Thylakoids',
    highlightKeyword: 'Thylakoids'
  },
  {
    frameIndex: 6,
    timestamp: 95,
    title: '6. Chlorophyll Photo-Excitation',
    caption: 'When blue and red photons strike chlorophyll, electrons are boosted to an excited, high-energy state.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
    formulaText: 'e⁻ Excitation via Sunlight',
    highlightKeyword: 'Photo-Excitation'
  },
  {
    frameIndex: 7,
    timestamp: 115,
    title: '7. Reactants Molecular Assembly',
    caption: 'Six Carbon Dioxide (CO₂) molecules from air combine with six Water (H₂O) molecules absorbed by roots.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: 'Reactants: 6 CO₂ + 6 H₂O',
    highlightKeyword: 'Reactants'
  },
  {
    frameIndex: 8,
    timestamp: 140,
    title: '8. Water Splitting (Photolysis)',
    caption: 'Solar photons split water molecules, releasing free oxygen gas (O₂) into the atmosphere for animals to breathe.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: '2 H₂O + hν → 4H⁺ + 4e⁻ + O₂↑',
    highlightKeyword: 'Photolysis'
  },
  {
    frameIndex: 9,
    timestamp: 165,
    title: '9. Glucose Sugar Ring Synthesis',
    caption: 'The Calvin cycle binds carbon atoms into a six-carbon sugar ring: C₆H₁₂O₆ (Glucose Carbohydrates).',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
    formulaText: 'C₆H₁₂O₆ (Glucose Sugar Ring)',
    highlightKeyword: 'Calvin Cycle'
  },
  {
    frameIndex: 10,
    timestamp: 185,
    title: '10. The Global Oxygen Biosphere',
    caption: 'Green plants produce 100% of the breathable molecular oxygen in Earth\'s atmosphere, sustaining all animal life.',
    diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
    formulaText: 'Atmospheric O₂ Balance',
    highlightKeyword: 'Biosphere'
  }
];

export const FrameScrollableAnimation: React.FC<FrameScrollableAnimationProps> = ({
  title = 'Stunning Visual Frame-to-Scrollable-Animation Engine',
  subtitle = 'How EduMotion AI deconstructs educational videos into high-resolution visual frames, then transforms them into an interactive scrollable learning experience.',
  frames = DEFAULT_FRAMES,
  quizzes,
  showExportButton = true
}) => {
  const [currentFrameIdx, setCurrentFrameIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showQuizModal, setShowQuizModal] = useState<boolean>(false);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeFrame = frames[currentFrameIdx] || frames[0];

  // Optional auto-play through frames
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentFrameIdx((prev) => {
        if (prev >= frames.length - 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, [isPlaying, frames.length]);

  const handleNextFrame = () => {
    if (currentFrameIdx < frames.length - 1) {
      setCurrentFrameIdx(currentFrameIdx + 1);
    } else {
      setCurrentFrameIdx(0);
    }
  };

  const handlePrevFrame = () => {
    if (currentFrameIdx > 0) {
      setCurrentFrameIdx(currentFrameIdx - 1);
    } else {
      setCurrentFrameIdx(frames.length - 1);
    }
  };

  const handleExportScrollableLesson = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  // Check if there is an interactive quiz at this frame
  const checkQuizForFrame = (index: number) => {
    if (!quizzes || quizzes.length === 0) return null;
    if (index === 3 || index === 7) {
      return quizzes[index === 3 ? 0 : 1] || quizzes[0];
    }
    return null;
  };

  const currentQuiz = checkQuizForFrame(currentFrameIdx);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6 text-slate-100"
    >
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-gradient-to-r from-brand-500 to-purple-600 text-white rounded-full uppercase tracking-wider">
              Special Visual Mode
            </span>
            <span className="text-xs text-slate-400 font-medium flex items-center space-x-1">
              <Layers className="w-3.5 h-3.5 text-brand-400" />
              <span>Scroll-Driven Animation Conversion</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">{title}</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl mt-0.5">{subtitle}</p>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              isPlaying
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/25'
                : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/25'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Auto-Play' : 'Auto-Play Frames'}</span>
          </button>

          {showExportButton && (
            <button
              onClick={handleExportScrollableLesson}
              disabled={isExporting}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all"
              title="Download standalone HTML5 scrollable interactive lesson"
            >
              {isExporting ? (
                <RefreshCw className="w-4 h-4 animate-spin text-brand-400" />
              ) : (
                <Download className="w-4 h-4 text-brand-400" />
              )}
              <span>{isExporting ? 'Packaging...' : 'Export Web Lesson'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Toast for successful export */}
      {exportSuccess && (
        <div className="my-3 p-3 bg-emerald-600/20 border border-emerald-500 text-emerald-300 rounded-xl flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>
              Scrollable interactive lesson package generated! Users can embed or scroll this lesson anywhere.
            </span>
          </div>
        </div>
      )}

      {/* Main Viewport Grid: Frame Graphic & Interactive Overlays */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left 8 Cols: The Dynamic SVG Graphic & Visual Frame */}
        <div className="lg:col-span-8 relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group min-h-[340px] sm:min-h-[420px]">
          {/* Top Frame Counter Badge overlay */}
          <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
            <div className="px-3 py-1 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-full text-xs font-mono font-bold text-white flex items-center space-x-1.5">
              <Film className="w-3.5 h-3.5 text-brand-400" />
              <span>
                FRAME {String(currentFrameIdx + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
              </span>
            </div>

            {activeFrame.formulaText && (
              <div className="px-3 py-1 bg-purple-900/70 backdrop-blur-md border border-purple-500/50 rounded-full text-xs font-mono font-bold text-purple-200 shadow-md">
                {activeFrame.formulaText}
              </div>
            )}
          </div>

          {/* Interactive Quiz Trigger Badge if present */}
          {currentQuiz && (
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setShowQuizModal(true)}
                className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-full shadow-lg flex items-center space-x-1.5 animate-bounce"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Interactive Quiz Checkpoint!</span>
              </button>
            </div>
          )}

          {/* Render Active Frame SVG */}
          <div className="w-full h-full flex-1 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-2">
            <div
              className="w-full h-full flex items-center justify-center transition-all duration-500 transform"
              dangerouslySetInnerHTML={{ __html: activeFrame.diagramSvg }}
            />
          </div>

          {/* Bottom Captions Overlay Box */}
          <div className="relative z-20 p-4 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1">
              <div className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                {activeFrame.title}
              </div>
              <p className="text-sm font-medium text-slate-200 mt-0.5 leading-relaxed">
                {activeFrame.caption}
              </p>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={handlePrevFrame}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-700 transition-colors"
                title="Previous Frame"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextFrame}
                className="p-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg shadow-md transition-colors"
                title="Next Frame"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Scrollable Frame Inspector & Teacher Narration Sync */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          {/* Frame Narration & Audio Sync Panel */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  AI Teacher Voiceover Sync
                </span>
              </div>
              <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded">
                XTTS v2 Audio
              </span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-300 font-medium leading-relaxed italic">
              &ldquo;{activeFrame.caption}&rdquo;
            </div>

            {/* Keyword Highlight Callout */}
            {activeFrame.highlightKeyword && (
              <div className="flex items-center justify-between p-3 bg-brand-900/20 border border-brand-500/30 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-brand-400" />
                  <span className="text-xs text-brand-300 font-semibold">
                    Key Term: <span className="text-white font-bold">{activeFrame.highlightKeyword}</span>
                  </span>
                </div>
                <span className="text-[10px] bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded-full font-mono">
                  00:{String(activeFrame.timestamp).padStart(2, '0')}
                </span>
              </div>
            )}

            {/* Interactive Scrubber Slider */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                <span>Interactive Frame Scrubber</span>
                <span>
                  {currentFrameIdx + 1} / {frames.length}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={frames.length - 1}
                value={currentFrameIdx}
                onChange={(e) => setCurrentFrameIdx(Number(e.target.value))}
                className="w-full accent-brand-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Conversion Pipeline Badge */}
          <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-2xl">
            <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-brand-400" />
              <span>Why Scrollable Animations Work Better</span>
            </h4>
            <p className="text-[11px] text-slate-400 mt-1 leading-normal">
              Instead of passive video viewing, scrollable frame lessons let students pause at any diagram, read synced math formulas, and answer interactive quiz checkpoints at scene boundaries.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Filmstrip Thumbnails Bar */}
      <div className="pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Scrollable Lesson Filmstrip ({frames.length} Educational Frames)
          </span>
          <span className="text-[11px] text-slate-500">Click any thumbnail to jump</span>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700">
          {frames.map((frame, idx) => {
            const isSelected = idx === currentFrameIdx;
            return (
              <button
                key={frame.frameIndex}
                onClick={() => {
                  setCurrentFrameIdx(idx);
                  setIsPlaying(false);
                }}
                className={`group shrink-0 w-28 p-1.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-slate-800 border-brand-500 shadow-lg shadow-brand-500/20 scale-105'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="w-full h-14 bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center relative">
                  <div
                    className="w-full h-full scale-[0.35] origin-center transform pointer-events-none"
                    dangerouslySetInnerHTML={{ __html: frame.diagramSvg }}
                  />
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-slate-900/80 text-[9px] font-mono font-bold text-white rounded">
                    #{idx + 1}
                  </span>
                </div>
                <div className="mt-1.5 text-[10px] font-bold text-slate-300 truncate group-hover:text-white">
                  {frame.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Quiz Checkpoint Modal */}
      {showQuizModal && currentQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Interactive Quiz Checkpoint</h3>
                  <span className="text-xs text-slate-400">Answer to unlock remaining lesson frames</span>
                </div>
              </div>
              <span className="text-xs font-bold bg-slate-800 px-2.5 py-1 rounded-full text-brand-400">
                +{currentQuiz.points} Points
              </span>
            </div>

            <p className="text-sm font-semibold text-white">{currentQuiz.question}</p>

            <div className="space-y-2">
              {currentQuiz.options?.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuizAnswered(true);
                    if (option === currentQuiz.correctAnswer) {
                      setQuizFeedback('Correct! Excellent mastery of the material.');
                    } else {
                      setQuizFeedback(
                        `Incorrect. Correct Answer: ${currentQuiz.correctAnswer}. Explanation: ${currentQuiz.explanation}`
                      );
                    }
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/60 text-xs font-medium text-slate-200 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>

            {quizFeedback && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  quizFeedback.startsWith('Correct')
                    ? 'bg-emerald-600/20 border border-emerald-500 text-emerald-300'
                    : 'bg-amber-600/20 border border-amber-500 text-amber-300'
                }`}
              >
                {quizFeedback}
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => {
                  setShowQuizModal(false);
                  setQuizAnswered(false);
                  setQuizFeedback(null);
                }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white rounded-xl transition-colors"
              >
                Continue Lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
