import { Project } from '@/types';
import { MOCK_SVG_DIAGRAMS } from './mockSvgDiagrams';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-photosynthesis-101',
    title: 'The Mystery of Photosynthesis: How Plants Make Solar Energy',
    subject: 'Biology & Environmental Science',
    chapterTitle: 'Chapter 4: Cellular Bioenergetics',
    gradeLevel: 'Middle School / High School',
    learningObjectives: [
      'Understand how sunlight is converted into chemical energy via chlorophyll',
      'Identify the reactants (H2O, CO2) and products (Glucose, O2) of photosynthesis',
      'Distinguish between light-dependent reactions in the thylakoid and the Calvin cycle',
      'Analyze the ecological significance of plant oxygen production'
    ],
    preferredLanguage: 'English',
    duration: '3 min 45 sec',
    narrationVoice: 'Sarah (Friendly Teacher - XTTS v2)',
    narrationTone: 'Friendly teacher',
    narrationEngine: 'XTTS v2',
    videoStyle: 'Realistic cinematic style',
    aspectRatio: '16:9',
    difficultyLevel: 'Intermediate',
    videoMode: 'Cinematic Mode',
    status: 'Completed',
    createdAt: '2026-07-28 08:15',
    updatedAt: '2026-07-28 09:20',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80',
    totalDurationSeconds: 225,
    progressPercent: 100,
    subtitlesSrt: `1
00:00:01,000 --> 00:00:07,500
Welcome to cellular bioenergetics! Have you ever wondered how a tiny seed grows into a giant oak tree?

2
00:00:08,000 --> 00:00:16,200
The secret lies inside microscopic solar factories called chloroplasts. Let's explore how plants capture sunlight.

3
00:00:17,000 --> 00:00:26,000
Using the formula six C O two plus six H two O plus photons, plants synthesize glucose and release breathable oxygen.`,
    subtitlesVtt: `WEBVTT

00:01.000 --> 00:07.500
Welcome to cellular bioenergetics! Have you ever wondered how a tiny seed grows into a giant oak tree?

00:08.000 --> 00:16.200
The secret lies inside microscopic solar factories called chloroplasts. Let's explore how plants capture sunlight.

00:17.000 --> 00:26.000
Using the formula six C O two plus six H two O plus photons, plants synthesize glucose and release breathable oxygen.`,
    lessonPlan: {
      topicSummary: 'A cinematic exploration of how green plants absorb solar photons inside chloroplast thylakoids, splitting water molecules and reducing carbon dioxide into high-energy glucose carbohydrates while releasing oxygen.',
      keyConcepts: [
        'Chloroplast Architecture (Thylakoid, Granum, Stroma)',
        'Light-Dependent Reactions (Photon Excitation & Water Splitting)',
        'Calvin Cycle (Carbon Fixation into C6H12O6)',
        'Stomatal Gas Exchange (CO2 Intake, O2 Release)'
      ],
      importantDefinitions: [
        { term: 'Chloroplast', definition: 'An organelle found in plant and algae cells where photosynthesis occurs.' },
        { term: 'Thylakoid', definition: 'Membrane-bound compartments inside chloroplasts that contain photosynthetic pigments like chlorophyll.' },
        { term: 'Calvin Cycle', definition: 'A light-independent series of biochemical reactions that convert carbon dioxide and hydrogen-carrier compounds into glucose.' },
        { term: 'Stomata', definition: 'Microscopic pores on the underside of plant leaves that regulate the exchange of CO2 and O2.' }
      ],
      learningObjectives: [
        'Explain the role of chlorophyll in light absorption',
        'Write down and balance the photosynthesis chemical equation',
        'Compare thylakoid light reactions with stroma dark reactions'
      ],
      chapterBreakdown: [
        { chapter: '1. The Solar Factory in Leaves', summary: 'Introduction to green plants as Earth\'s primary solar energy converters.', estimatedMinutes: 1 },
        { chapter: '2. Inside the Chloroplast', summary: 'Deep dive into the granum stacks and thylakoid membrane structures.', estimatedMinutes: 1.5 },
        { chapter: '3. The Chemical Transformation', summary: 'Step-by-step breakdown of how H2O and CO2 convert into glucose and O2.', estimatedMinutes: 1.25 }
      ],
      suggestedLessonStructure: 'Hook with stunning forest sunlight -> Zoom into a leaf cell -> Explain light reaction inside thylakoid -> Show chemical equation transformation -> Check understanding with interactive quiz.',
      scriptForNarration: 'Welcome to cellular bioenergetics! Have you ever wondered how a tiny seed grows into a giant oak tree? The secret lies inside microscopic solar factories called chloroplasts. Let\'s explore how plants capture sunlight and turn it into life-sustaining energy.',
      revisionNotes: `• Core Equation: 6CO2 + 6H2O + Light Energy → C6H12O6 + 6O2
• Light reactions occur in the thylakoids; require water and sunlight; produce ATP, NADPH, and O2 gas.
• Dark reactions (Calvin cycle) occur in the stroma; use ATP and NADPH to fix CO2 into glucose.`,
      importantFormulas: [
        '6 CO₂ + 6 H₂O + Light Energy → C₆H₁₂O₆ + 6 O₂',
        'ΔG° = +2870 kJ/mol (Endergonic Solar Synthesis)'
      ],
      scenes: [
        {
          id: 'scene-photo-1',
          sceneNumber: 1,
          title: 'The Solar Factory of Earth',
          duration: 45,
          narrationScript: 'Welcome to cellular bioenergetics! Have you ever wondered how a tiny seed grows into a giant oak tree without eating soil? The secret is photosynthesis.',
          visualDescription: 'Cinematic sweeping shot of a lush green rainforest bathed in golden sunlight beams filtering through canopy leaves.',
          onScreenText: 'WHY GREEN PLANTS ARE EARTH\'S SOLAR POWER PLANTS',
          diagramRequirement: false,
          animationPrompt: 'Cinematic 4K drone shot through emerald rainforest leaves, golden sunbeams illuminating dew drops, ultra high definition Wan 2.2 style.',
          subtitleText: 'Have you ever wondered how a tiny seed grows into a giant oak tree? The secret is photosynthesis.',
          quizTrigger: false,
          visualStyle: 'Realistic cinematic style',
          imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 1,
              timestamp: 5,
              title: 'Canopy Solar Capture',
              caption: 'Every square meter of rainforest leaf absorbs up to 1,000 Watts of solar radiation.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: 'Solar Photon Absorption (hν)',
              highlightKeyword: 'Solar Radiation'
            },
            {
              frameIndex: 2,
              timestamp: 15,
              title: 'Leaf Cell Magnification',
              caption: 'Zooming 1,000x into the leaf epidermis reveals millions of plant cells packed with chloroplasts.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: 'Epidermal Stomatal Pores',
              highlightKeyword: 'Chloroplasts'
            },
            {
              frameIndex: 3,
              timestamp: 30,
              title: 'Stomatal Gas Intake',
              caption: 'Microscopic pores called stomata open during daylight to inhale atmospheric Carbon Dioxide.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: 'CO₂ Intake & O₂ Release',
              highlightKeyword: 'Stomata'
            }
          ]
        },
        {
          id: 'scene-photo-2',
          sceneNumber: 2,
          title: 'Inside the Chloroplast Organelle',
          duration: 60,
          narrationScript: 'Inside every plant cell are hundreds of chloroplasts. Within them sit stacks of thylakoid discs called grana, containing the green pigment chlorophyll.',
          visualDescription: 'Detailed 3D animated cross-section of a chloroplast cell showing green thylakoids and the stroma fluid.',
          onScreenText: 'CHLOROPLAST: GRANUM & THYLAKOID MEMBRANES',
          diagramRequirement: true,
          animationPrompt: 'Educational 3D scientific visualization of a chloroplast organelle, glowing green thylakoid stacks, sunlight photons hitting pigment molecules.',
          subtitleText: 'Inside sit stacks of thylakoid discs called grana, containing the green pigment chlorophyll.',
          quizTrigger: true,
          visualStyle: 'Scientific diagram style',
          imageUrl: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 4,
              timestamp: 50,
              title: 'The Chloroplast Double Membrane',
              caption: 'The chloroplast is protected by an outer and inner membrane enclosing the aqueous stroma.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
              formulaText: 'Outer & Inner Membrane Barrier',
              highlightKeyword: 'Stroma'
            },
            {
              frameIndex: 5,
              timestamp: 75,
              title: 'Grana Thylakoid Towers',
              caption: 'Thylakoids are stacked like solar panels to maximize the surface area exposed to sunlight.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
              formulaText: 'Granum = Stacked Thylakoids',
              highlightKeyword: 'Thylakoid Towers'
            },
            {
              frameIndex: 6,
              timestamp: 95,
              title: 'Chlorophyll Photo-Excitation',
              caption: 'When blue and red photons strike chlorophyll, electrons are boosted to a high-energy state.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
              formulaText: 'e⁻ Excitation via Sunlight',
              highlightKeyword: 'Photo-Excitation'
            }
          ]
        },
        {
          id: 'scene-photo-3',
          sceneNumber: 3,
          title: 'The Chemical Equation of Life',
          duration: 60,
          narrationScript: 'Let\'s look at the chemistry: Six carbon dioxide molecules combine with six water molecules. Powered by solar photons, they produce one glucose molecule and six oxygen molecules.',
          visualDescription: 'Animated whiteboard chemical equation balancing CO2 and H2O into Glucose and Oxygen with colorful molecular models.',
          onScreenText: '6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂',
          diagramRequirement: true,
          animationPrompt: 'Animated molecular infographic showing CO2 and H2O spheres assembling into a hexagonal glucose sugar ring while releasing oxygen bubbles.',
          subtitleText: 'Six CO2 plus six H2O powered by solar photons produce one glucose and six oxygen molecules.',
          quizTrigger: true,
          visualStyle: 'Animated infographic',
          imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 7,
              timestamp: 115,
              title: 'Reactants Assembly',
              caption: 'Six Carbon Dioxide (CO₂) molecules from air combine with six Water (H₂O) molecules absorbed by roots.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: '6 CO₂ + 6 H₂O',
              highlightKeyword: 'Reactants'
            },
            {
              frameIndex: 8,
              timestamp: 140,
              title: 'Water Splitting (Photolysis)',
              caption: 'Solar photons split water molecules, releasing free oxygen gas (O₂) into the atmosphere.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: '2 H₂O + hν → 4H⁺ + 4e⁻ + O₂↑',
              highlightKeyword: 'Photolysis'
            },
            {
              frameIndex: 9,
              timestamp: 165,
              title: 'Glucose Sugar Ring Synthesis',
              caption: 'The Calvin cycle binds carbon atoms into a six-carbon sugar ring: C₆H₁₂O₆ (Glucose).',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
              formulaText: 'C₆H₁₂O₆ (Glucose Sugar)',
              highlightKeyword: 'Calvin Cycle'
            }
          ]
        },
        {
          id: 'scene-photo-4',
          sceneNumber: 4,
          title: 'Why Photosynthesis Matters for Humanity',
          duration: 60,
          narrationScript: 'Without this reaction, Earth would have no breathable oxygen and no food chain. Every breath you take connects you directly to plant chloroplasts.',
          visualDescription: 'Cinematic montage of forest ecosystems, wildlife, and human civilization thriving under clean blue skies.',
          onScreenText: 'THE FOUNDATION OF EARTH\'S FOOD CHAIN & OXYGEN',
          diagramRequirement: false,
          animationPrompt: 'Cinematic Wan 2.2 visualization of breathing forest canopy connecting to Earth biosphere, ultra crisp 4K educational style.',
          subtitleText: 'Every breath you take connects you directly to plant chloroplasts.',
          quizTrigger: true,
          visualStyle: 'Realistic cinematic style',
          imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 10,
              timestamp: 185,
              title: 'The Oxygen Cycle',
              caption: 'Plants produce 100% of the breathable molecular oxygen in Earth\'s atmosphere.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_solar,
              formulaText: 'O₂ Atmospheric Balance',
              highlightKeyword: 'Oxygen Cycle'
            },
            {
              frameIndex: 11,
              timestamp: 210,
              title: 'Primary Energy Base',
              caption: 'All agricultural crops, fruits, and organic fuels trace their energy back to plant photosynthesis.',
              diagramSvg: MOCK_SVG_DIAGRAMS.photosynthesis_chloroplast,
              formulaText: 'Solar → Chemical Transformation',
              highlightKeyword: 'Energy Foundation'
            }
          ]
        }
      ],
      quizzes: [
        {
          id: 'quiz-1',
          sceneNumber: 2,
          timestamp: 90,
          type: 'multiple-choice',
          question: 'Where do the light-dependent reactions of photosynthesis take place?',
          options: ['In the outer membrane', 'In the thylakoid membrane (Grana)', 'In the cell nucleus', 'In the mitochondria'],
          correctAnswer: 'In the thylakoid membrane (Grana)',
          explanation: 'Thylakoid membranes contain chlorophyll pigments which capture photons to produce ATP and NADPH.',
          points: 10
        },
        {
          id: 'quiz-2',
          sceneNumber: 3,
          timestamp: 150,
          type: 'fill-blank',
          question: 'In the chemical equation of photosynthesis, 6 CO2 + 6 H2O + Light Energy yields _____ + 6 O2.',
          options: ['C6H12O6 (Glucose)', 'CH4 (Methane)', 'C2H5OH (Ethanol)', 'H2O2 (Peroxide)'],
          correctAnswer: 'C6H12O6 (Glucose)',
          explanation: 'Glucose (C6H12O6) is the primary energy carbohydrate synthesized during the Calvin cycle.',
          points: 15
        },
        {
          id: 'quiz-3',
          sceneNumber: 3,
          timestamp: 170,
          type: 'true-false',
          question: 'True or False: Oxygen released by plants comes from carbon dioxide (CO2).',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation: 'Oxygen released during photosynthesis comes from the splitting of water molecules (photolysis), not from CO2.',
          points: 10
        },
        {
          id: 'quiz-4',
          sceneNumber: 4,
          timestamp: 215,
          type: 'short-answer',
          question: 'Why are chloroplasts green to the human eye?',
          options: ['They absorb green light', 'Chlorophyll reflects green wavelengths while absorbing blue and red', 'Because of water droplets', 'Because of nitrogen gas'],
          correctAnswer: 'Chlorophyll reflects green wavelengths while absorbing blue and red',
          explanation: 'Chlorophyll a and b strongly absorb red and blue wavelengths of sunlight, reflecting the remaining green spectrum back to our eyes.',
          points: 15
        }
      ]
    }
  },
  {
    id: 'proj-quantum-qubits',
    title: 'Quantum Superposition & Qubits Explained Visually',
    subject: 'Physics & Computer Science',
    chapterTitle: 'Lecture 2: Qubit Mathematics & The Bloch Sphere',
    gradeLevel: 'Undergraduate / Technical',
    learningObjectives: [
      'Understand how qubits differ from classical bits (0 and 1)',
      'Interpret the probability amplitudes alpha and beta in a superposition state',
      'Visualize qubit rotations on the 3D Bloch sphere'
    ],
    preferredLanguage: 'English',
    duration: '5 minutes',
    narrationVoice: 'David (Professional Instructor - XTTS v2)',
    narrationTone: 'Professional instructor',
    narrationEngine: 'XTTS v2',
    videoStyle: 'Educational whiteboard',
    aspectRatio: '16:9',
    difficultyLevel: 'Advanced',
    videoMode: 'Education Mode',
    status: 'Completed',
    createdAt: '2026-07-27 14:30',
    updatedAt: '2026-07-28 07:10',
    thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=80',
    totalDurationSeconds: 300,
    progressPercent: 100,
    subtitlesSrt: `1
00:00:01,000 --> 00:00:06,500
Unlike classical computer bits that are either zero or one, a qubit can exist in a superposition of both states simultaneously.`,
    subtitlesVtt: `WEBVTT

00:01.000 --> 00:06.500
Unlike classical computer bits that are either zero or one, a qubit can exist in a superposition of both states simultaneously.`,
    lessonPlan: {
      topicSummary: 'An intuitive visual guide to quantum computing qubits, Bloch sphere coordinate geometry, and quantum superposition using CogVideoX educational animations.',
      keyConcepts: [
        'Classical Bit vs. Qubit',
        'Superposition State (|ψ⟩ = α|0⟩ + β|1⟩)',
        'Bloch Sphere Geometry',
        'Wavefunction Collapse upon Measurement'
      ],
      importantDefinitions: [
        { term: 'Qubit', definition: 'The basic unit of quantum information, analogous to the classical bit.' },
        { term: 'Superposition', definition: 'The ability of a quantum system to be in multiple states at the same time until measured.' },
        { term: 'Bloch Sphere', definition: 'A geometric representation of the pure state space of a two-level quantum mechanical system.' }
      ],
      learningObjectives: [
        'Calculate probability amplitude normalization |α|² + |β|² = 1',
        'Map state vectors onto the Bloch sphere'
      ],
      chapterBreakdown: [
        { chapter: '1. Beyond 0 and 1', summary: 'Why classical computing hits a wall at atomic scales.', estimatedMinutes: 1.5 },
        { chapter: '2. The Bloch Sphere', summary: 'Visualizing quantum states in 3D coordinate space.', estimatedMinutes: 2 },
        { chapter: '3. Measurement Collapse', summary: 'How observation forces a qubit into a definite state.', estimatedMinutes: 1.5 }
      ],
      suggestedLessonStructure: 'Contrast coin toss with spinning coin -> Introduce Dirac bracket notation -> Render 3D Bloch sphere -> Interactive Quiz.',
      scriptForNarration: 'Unlike classical computer bits that are either zero or one, a qubit can exist in a superposition of both states simultaneously. Think of a spinning coin on a table: while spinning, it is neither heads nor tails, but a combination of both.',
      revisionNotes: `• State Vector: |ψ⟩ = α|0⟩ + β|1⟩ where α and β are complex probability amplitudes.
• Normalization condition: |α|² + |β|² = 1.
• Upon measurement in the computational basis, probability of observing |0⟩ is |α|² and |1⟩ is |β|².`,
      importantFormulas: [
        '|ψ⟩ = α|0⟩ + β|1⟩',
        '|α|² + |β|² = 1',
        'H|0⟩ = 1/√2 (|0⟩ + |1⟩)'
      ],
      scenes: [
        {
          id: 'scene-qubit-1',
          sceneNumber: 1,
          title: 'Classical Bits vs Quantum Superposition',
          duration: 90,
          narrationScript: 'A classical bit is like a light switch: strictly ON or OFF. A quantum qubit is like a sphere where the state can point anywhere on the surface.',
          visualDescription: 'Whiteboard illustration contrasting a digital binary switch with a shimmering 3D quantum sphere.',
          onScreenText: 'CLASSICAL BIT: 0 OR 1  |  QUBIT: |ψ⟩ = α|0⟩ + β|1⟩',
          diagramRequirement: true,
          animationPrompt: 'Whiteboard educational animation showing 0 and 1 merging into a glowing purple superposition quantum wave.',
          subtitleText: 'A classical bit is strictly ON or OFF. A qubit points anywhere on a 3D sphere.',
          quizTrigger: true,
          visualStyle: 'Educational whiteboard',
          imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 1,
              timestamp: 10,
              title: 'Binary Limitations',
              caption: 'Classical transistors store bits as discrete voltage levels representing 0 or 1.',
              diagramSvg: MOCK_SVG_DIAGRAMS.quantum_qubit,
              formulaText: 'Bit ∈ {0, 1}',
              highlightKeyword: 'Classical Bits'
            },
            {
              frameIndex: 2,
              timestamp: 40,
              title: 'Superposition Vector',
              caption: 'In quantum mechanics, the state vector exists as a linear combination of basis states.',
              diagramSvg: MOCK_SVG_DIAGRAMS.quantum_qubit,
              formulaText: '|ψ⟩ = α|0⟩ + β|1⟩',
              highlightKeyword: 'Superposition'
            }
          ]
        },
        {
          id: 'scene-qubit-2',
          sceneNumber: 2,
          title: 'Geometry of the Bloch Sphere',
          duration: 120,
          narrationScript: 'The Bloch sphere maps state zero to the North Pole and state one to the South Pole. Superposition states lie along the equator.',
          visualDescription: '3D interactive Bloch sphere with rotating vector arrows showing Hadamard gate transformations.',
          onScreenText: 'NORTH POLE: |0⟩  |  SOUTH POLE: |1⟩  |  EQUATOR: SUPERPOSITION',
          diagramRequirement: true,
          animationPrompt: 'CogVideoX 3D scientific visualization of Bloch sphere rotating with purple glowing quantum state vector.',
          subtitleText: 'The Bloch sphere maps state zero to the North Pole and state one to the South Pole.',
          quizTrigger: true,
          visualStyle: 'Scientific diagram style',
          imageUrl: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 3,
              timestamp: 100,
              title: 'Bloch Sphere Coordinates',
              caption: 'Any pure qubit state can be represented as a point on the surface of a unit sphere in 3D.',
              diagramSvg: MOCK_SVG_DIAGRAMS.quantum_qubit,
              formulaText: '|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩',
              highlightKeyword: 'Bloch Sphere'
            }
          ]
        }
      ],
      quizzes: [
        {
          id: 'quiz-q-1',
          sceneNumber: 1,
          timestamp: 75,
          type: 'multiple-choice',
          question: 'What is the sum of probabilities |alpha|^2 + |beta|^2 for a valid qubit state vector?',
          options: ['0', '1', '2', 'Infinity'],
          correctAnswer: '1',
          explanation: 'Total probability across all orthogonal basis states must always equal 1 (100%).',
          points: 10
        }
      ]
    }
  },
  {
    id: 'proj-french-revolution',
    title: 'The French Revolution: The Storming of the Bastille',
    subject: 'History & World Civ',
    chapterTitle: 'Unit 3: Age of Revolutions (1789-1799)',
    gradeLevel: 'High School',
    learningObjectives: [
      'Explain the socio-economic tensions of the Three Estates in 18th-century France',
      'Analyze why the Bastille fortress became a symbol of royal tyranny on July 14, 1789',
      'Understand the drafting of the Declaration of the Rights of Man and of the Citizen'
    ],
    preferredLanguage: 'English',
    duration: '3 minutes',
    narrationVoice: 'Michael (Energetic Presenter - Piper TTS)',
    narrationTone: 'Energetic presenter',
    narrationEngine: 'Piper',
    videoStyle: 'Historical/documentary style',
    aspectRatio: '16:9',
    difficultyLevel: 'Beginner',
    videoMode: 'Fast Mode',
    status: 'Completed',
    createdAt: '2026-07-28 06:00',
    updatedAt: '2026-07-28 08:30',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509024644558-2f56ce76c490?w=800&auto=format&fit=crop&q=80',
    totalDurationSeconds: 180,
    progressPercent: 100,
    subtitlesSrt: `1
00:00:01,000 --> 00:00:07,000
Paris, July 14th, 1789. Tensions boil over as thousands of citizens march toward the Bastille fortress.`,
    subtitlesVtt: `WEBVTT

00:01.000 --> 00:07.000
Paris, July 14th, 1789. Tensions boil over as thousands of citizens march toward the Bastille fortress.`,
    lessonPlan: {
      topicSummary: 'A fast-paced historical documentary lesson detailing how the French Third Estate revolted against King Louis XVI and stormed the Bastille fortress.',
      keyConcepts: [
        'The Three Estates (Clergy, Nobility, Commoners)',
        'Bread Famine & Taxation Tensions',
        'July 14, 1789 Storming of the Bastille',
        'Liberty, Equality, Fraternity'
      ],
      importantDefinitions: [
        { term: 'Bastille', definition: 'A medieval fortress used as a state prison by the kings of France.' },
        { term: 'Third Estate', definition: 'The common people of France, comprising 98% of the population who paid almost all taxes.' }
      ],
      learningObjectives: [
        'Identify the causes of the 1789 Parisian uprising',
        'Recognize the national significance of Bastille Day'
      ],
      chapterBreakdown: [
        { chapter: '1. A Kingdom in Crisis', summary: 'Taxation without representation and famine in Paris.', estimatedMinutes: 1 },
        { chapter: '2. The Siege of Bastille', summary: 'How citizens breached the fortress gates.', estimatedMinutes: 2 }
      ],
      suggestedLessonStructure: 'Dramatic opening of 18th-century Paris -> The Three Estates chart -> Battle for Bastille -> Legacy of Democracy.',
      scriptForNarration: 'Paris, July 14th, 1789. Tensions boil over as thousands of citizens march toward the Bastille fortress, demanding gunpowder and freedom from royal oppression.',
      revisionNotes: `• July 14, 1789 is celebrated as France's National Day (Bastille Day).
• Led directly to the Declaration of the Rights of Man and of the Citizen.`,
      importantFormulas: [
        '"Liberté, Égalité, Fraternité"',
        '3rd Estate = 98% of Population (0% Political Voice)'
      ],
      scenes: [
        {
          id: 'scene-french-1',
          sceneNumber: 1,
          title: 'The Three Estates & Economic Collapse',
          duration: 90,
          narrationScript: 'In 1789, French society was rigidly divided into Three Estates. The clergy and nobility paid no taxes, leaving the impoverished Third Estate to carry the entire nation.',
          visualDescription: 'Historical infographic chart showing 98% commoners supporting the wealthy 2% aristocracy.',
          onScreenText: 'THE THREE ESTATES: 1ST (CLERGY) • 2ND (NOBILITY) • 3RD (98% COMMONERS)',
          diagramRequirement: true,
          animationPrompt: 'Historical oil painting style illustration of 18th century Paris streets and citizens protesting.',
          subtitleText: 'The clergy and nobility paid no taxes, leaving the impoverished Third Estate to carry the nation.',
          quizTrigger: true,
          visualStyle: 'Historical/documentary style',
          imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 1,
              timestamp: 15,
              title: 'The Three Estates Chart',
              caption: 'The First (Clergy) and Second (Nobility) Estates held 40% of land while paying zero tax.',
              diagramSvg: MOCK_SVG_DIAGRAMS.french_revolution,
              formulaText: '98% Commoners vs 2% Privileged',
              highlightKeyword: 'Three Estates'
            }
          ]
        },
        {
          id: 'scene-french-2',
          sceneNumber: 2,
          title: 'Storming the Medieval Fortress',
          duration: 90,
          narrationScript: 'On July 14th, armed Parisians surrounded the Bastille. After hours of combat, the fortress surrendered, signaling the birth of the French Revolution.',
          visualDescription: 'Dramatic illustration of the Bastille towers surrounded by smoke and revolutionary tricolor flags.',
          onScreenText: 'JULY 14, 1789: STORMING OF THE BASTILLE',
          diagramRequirement: false,
          animationPrompt: 'LTX Video fast render of revolutionary crowd with tricolor flag waving before stone fortress towers.',
          subtitleText: 'After hours of combat, the fortress surrendered, signaling the birth of the French Revolution.',
          quizTrigger: true,
          visualStyle: 'Historical/documentary style',
          imageUrl: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 2,
              timestamp: 60,
              title: 'Fall of Royal Tyranny',
              caption: 'The capture of the Bastille gave the revolutionaries gunpowder and shattered the myth of royal invincibility.',
              diagramSvg: MOCK_SVG_DIAGRAMS.french_revolution,
              formulaText: 'Liberté, Égalité, Fraternité',
              highlightKeyword: 'Bastille'
            }
          ]
        }
      ],
      quizzes: [
        {
          id: 'quiz-f-1',
          sceneNumber: 1,
          timestamp: 60,
          type: 'multiple-choice',
          question: 'Which Estate represented the common people of France in 1789?',
          options: ['First Estate', 'Second Estate', 'Third Estate', 'Fourth Estate'],
          correctAnswer: 'Third Estate',
          explanation: 'The Third Estate comprised 98% of the French population, including peasants, artisans, and bourgeoisie.',
          points: 10
        }
      ]
    }
  },
  {
    id: 'proj-neural-networks',
    title: 'Neural Networks & Backpropagation Simplified',
    subject: 'Computer Science & AI',
    chapterTitle: 'Module 5: Deep Learning Fundamentals',
    gradeLevel: 'Professional / Coaching',
    learningObjectives: [
      'Understand forward propagation of inputs through hidden layers',
      'Explain how the loss function measures prediction error',
      'Visualize backpropagation using gradient descent w_new = w_old - eta * (dE/dw)'
    ],
    preferredLanguage: 'English',
    duration: '4 min 20 sec',
    narrationVoice: 'Emma (Calm Narrator - XTTS v2)',
    narrationTone: 'Calm narrator',
    narrationEngine: 'XTTS v2',
    videoStyle: '2D explainer animation',
    aspectRatio: '16:9',
    difficultyLevel: 'Intermediate',
    videoMode: 'Cinematic Mode',
    status: 'Completed',
    createdAt: '2026-07-28 07:45',
    updatedAt: '2026-07-28 09:10',
    thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
    totalDurationSeconds: 260,
    progressPercent: 100,
    subtitlesSrt: `1
00:00:01,000 --> 00:00:08,000
How do artificial neural networks learn? Every synapse has a weight that strengthens or weakens based on error feedback.`,
    subtitlesVtt: `WEBVTT

00:01.000 --> 00:08.000
How do artificial neural networks learn? Every synapse has a weight that strengthens or weakens based on error feedback.`,
    lessonPlan: {
      topicSummary: 'A visual explainer animation breaking down how artificial neural networks adjust synaptic weights via calculus gradient descent and backpropagation.',
      keyConcepts: [
        'Perceptron & Synaptic Weights',
        'Activation Functions (ReLU, Sigmoid)',
        'Loss Function Error Surface',
        'Backpropagation (Chain Rule Calculus)'
      ],
      importantDefinitions: [
        { term: 'Weight', definition: 'A numerical parameter within a neural network that transforms input data.' },
        { term: 'Backpropagation', definition: 'An algorithm for calculating the gradient of the loss function with respect to each weight by the chain rule.' }
      ],
      learningObjectives: [
        'Write the weight update equation w_new = w - eta * grad',
        'Visualize error descent on a 3D loss surface'
      ],
      chapterBreakdown: [
        { chapter: '1. The Artificial Neuron', summary: 'Weighted sum and ReLU activation.', estimatedMinutes: 1.5 },
        { chapter: '2. The Chain Rule in Action', summary: 'Propagating error backwards from output to input.', estimatedMinutes: 2.5 }
      ],
      suggestedLessonStructure: 'Show biological brain vs artificial neural net -> Animate weight propagation -> Explain gradient descent equation.',
      scriptForNarration: 'How do artificial neural networks learn? Every synapse has a weight that strengthens or weakens based on error feedback. Using the chain rule of calculus, backpropagation updates weights to minimize prediction loss.',
      revisionNotes: `• Forward pass computes predicted output ŷ.
• Loss L measures difference between true target y and prediction ŷ.
• Backward pass computes partial derivatives ∂L/∂w for weight updates.`,
      importantFormulas: [
        'w_{new} = w_{old} - η · (∂E/∂w)',
        'f(x) = max(0, x) [ReLU]',
        'E = ½(y - ŷ)²'
      ],
      scenes: [
        {
          id: 'scene-nn-1',
          sceneNumber: 1,
          title: 'Anatomy of an Artificial Neuron',
          duration: 120,
          narrationScript: 'Each artificial neuron takes inputs x, multiplies them by weights w, adds a bias b, and passes the result through an activation function like ReLU.',
          visualDescription: '2D explainer diagram showing glowing blue input nodes connected by synapses to emerald hidden nodes.',
          onScreenText: 'ŷ = σ( Σ(wᵢ·xᵢ) + b )',
          diagramRequirement: true,
          animationPrompt: 'Wan 2.2 crisp 2D explainer animation of neural network nodes pulsing with light signals.',
          subtitleText: 'Each neuron takes inputs x, multiplies them by weights w, adds a bias b, and passes through ReLU.',
          quizTrigger: true,
          visualStyle: '2D explainer animation',
          imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 1,
              timestamp: 30,
              title: 'Synaptic Weight Matrix',
              caption: 'Weights act as importance valves: large weights amplify signals while zero weights block them.',
              diagramSvg: MOCK_SVG_DIAGRAMS.neural_network,
              formulaText: 'W = [w₁₁, w₁₂, ...]',
              highlightKeyword: 'Synaptic Weights'
            }
          ]
        },
        {
          id: 'scene-nn-2',
          sceneNumber: 2,
          title: 'Gradient Descent & The Error Landscape',
          duration: 140,
          narrationScript: 'Imagine walking down a foggy mountain valley. Gradient descent finds the steepest downhill slope to reach the lowest error at the valley floor.',
          visualDescription: '3D topographic error surface with a glowing red ball rolling down into the global minimum bowl.',
          onScreenText: 'w_new = w_old - η · ∇E(w)',
          diagramRequirement: true,
          animationPrompt: 'Animated 3D topographic error landscape with glowing ball rolling down valley to minimize loss.',
          subtitleText: 'Gradient descent finds the steepest downhill slope to reach the lowest error at the valley floor.',
          quizTrigger: true,
          visualStyle: '2D explainer animation',
          imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
          status: 'Completed',
          frames: [
            {
              frameIndex: 2,
              timestamp: 90,
              title: 'The Weight Update Rule',
              caption: 'Learning rate (η) controls step size: too small takes forever, too large overshoots the valley.',
              diagramSvg: MOCK_SVG_DIAGRAMS.neural_network,
              formulaText: 'w_new = w_old - η * (∂E/∂w)',
              highlightKeyword: 'Gradient Descent'
            }
          ]
        }
      ],
      quizzes: [
        {
          id: 'quiz-nn-1',
          sceneNumber: 2,
          timestamp: 110,
          type: 'multiple-choice',
          question: 'What is the purpose of the learning rate (eta) in gradient descent?',
          options: ['To count the number of layers', 'To control the step size of each weight update', 'To increase the error', 'To randomize the dataset'],
          correctAnswer: 'To control the step size of each weight update',
          explanation: 'The learning rate scales the magnitude of the calculated gradient step toward the minimum error.',
          points: 10
        }
      ]
    }
  }
];
