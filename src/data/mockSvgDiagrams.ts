export const MOCK_SVG_DIAGRAMS: Record<string, string> = {
  photosynthesis_chloroplast: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-xl">
    <!-- Sunlight Beams -->
    <g opacity="0.35">
      <path d="M 0 0 L 250 450 L 320 450 L 0 0 Z" fill="url(#sunGrad)" />
      <path d="M 100 0 L 450 450 L 520 450 L 100 0 Z" fill="url(#sunGrad)" />
    </g>
    <defs>
      <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10b981" />
        <stop offset="100%" stop-color="#047857" />
      </linearGradient>
    </defs>
    <!-- Chloroplast Cell Outer Membrane -->
    <ellipse cx="400" cy="230" rx="280" ry="160" fill="none" stroke="#10b981" stroke-width="4" stroke-dasharray="8 4" />
    <ellipse cx="400" cy="230" rx="260" ry="145" fill="rgba(16, 185, 129, 0.15)" stroke="#34d399" stroke-width="2" />
    <!-- Thylakoid Stacks -->
    <g transform="translate(240, 170)">
      <rect x="0" y="0" width="50" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="22" width="50" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="44" width="50" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="66" width="50" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <text x="25" y="-12" fill="#a7f3d0" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Granum</text>
    </g>
    <g transform="translate(490, 160)">
      <rect x="0" y="0" width="55" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="22" width="55" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="44" width="55" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="66" width="55" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
      <rect x="0" y="88" width="55" height="15" rx="6" fill="#059669" stroke="#6ee7b7" />
    </g>
    <!-- Connecting Stromal Lamellae -->
    <line x1="290" y1="195" x2="490" y2="185" stroke="#10b981" stroke-width="3" />
    <line x1="290" y1="230" x2="490" y2="235" stroke="#10b981" stroke-width="3" />
    <!-- Chemical Arrows & Badges -->
    <g transform="translate(100, 90)">
      <rect x="0" y="0" width="110" height="34" rx="17" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="55" y="22" fill="#38bdf8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">H₂O + CO₂</text>
    </g>
    <g transform="translate(580, 290)">
      <rect x="0" y="0" width="140" height="34" rx="17" fill="#1e293b" stroke="#f43f5e" stroke-width="2"/>
      <text x="70" y="22" fill="#fda4af" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">C₆H₁₂O₆ + O₂ ↑</text>
    </g>
    <!-- Title Label -->
    <text x="400" y="45" fill="#f8fafc" font-family="sans-serif" font-size="20" font-weight="800" text-anchor="middle" letter-spacing="1">CHLOROPLAST LIGHT &amp; DARK REACTIONS</text>
    <text x="400" y="415" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">AI Visual Synthesis • Biological Explainer Mode • 60 FPS Frame Engine</text>
  </svg>`,

  photosynthesis_solar: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 rounded-xl">
    <!-- Sun Illustration -->
    <circle cx="150" cy="120" r="60" fill="#f59e0b" filter="drop-shadow(0 0 25px rgba(245,158,11,0.6))" />
    <circle cx="150" cy="120" r="45" fill="#fef08a" />
    <text x="150" y="125" fill="#78350f" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">PHOTONS (hν)</text>
    <!-- Photon Energy Waves -->
    <path d="M 210 130 Q 320 160 410 200" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 6" />
    <path d="M 190 160 Q 310 210 400 240" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="8 6" />
    <!-- Leaf Cross Section -->
    <path d="M 380 180 Q 550 150 700 260 Q 600 360 400 310 Z" fill="#10b981" stroke="#34d399" stroke-width="4" />
    <!-- Stomatal Pore Detail -->
    <circle cx="530" cy="255" r="30" fill="#047857" stroke="#6ee7b7" stroke-width="3" />
    <text x="530" y="260" fill="#ecfdf5" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">STOMATA</text>
    <!-- Formula Overlay Banner -->
    <rect x="200" y="360" width="400" height="48" rx="24" fill="rgba(15, 23, 42, 0.85)" stroke="#38bdf8" stroke-width="2" />
    <text x="400" y="390" fill="#38bdf8" font-family="monospace" font-size="18" font-weight="bold" text-anchor="middle">6CO₂ + 6H₂O + Solar Energy → C₆H₁₂O₆ + 6O₂</text>
    <text x="400" y="38" fill="#f8fafc" font-family="sans-serif" font-size="20" font-weight="800" text-anchor="middle">SOLAR PHOTON CAPTURE &amp; CONVERSION</text>
  </svg>`,

  quantum_qubit: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 rounded-xl">
    <!-- Grid floor -->
    <g stroke="#3b82f6" stroke-width="0.5" opacity="0.25">
      <line x1="100" y1="380" x2="700" y2="380" />
      <line x1="150" y1="350" x2="650" y2="350" />
      <line x1="200" y1="320" x2="600" y2="320" />
      <line x1="400" y1="320" x2="100" y2="380" />
      <line x1="400" y1="320" x2="700" y2="380" />
    </g>
    <!-- Bloch Sphere -->
    <circle cx="400" cy="210" r="130" fill="none" stroke="#a855f7" stroke-width="3" opacity="0.8" />
    <ellipse cx="400" cy="210" rx="130" ry="40" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4" />
    <!-- Axes -->
    <line x1="400" y1="60" x2="400" y2="360" stroke="#94a3b8" stroke-width="2" />
    <line x1="250" y1="210" x2="550" y2="210" stroke="#94a3b8" stroke-width="2" />
    <!-- Superposition Vector -->
    <line x1="400" y1="210" x2="490" y2="110" stroke="#f43f5e" stroke-width="4" marker-end="url(#arrow)" />
    <circle cx="490" cy="110" r="8" fill="#f43f5e" />
    <!-- Labels -->
    <text x="400" y="45" fill="#f8fafc" font-family="monospace" font-size="18" font-weight="bold" text-anchor="middle">|0⟩ (North Pole)</text>
    <text x="400" y="385" fill="#f8fafc" font-family="monospace" font-size="18" font-weight="bold" text-anchor="middle">|1⟩ (South Pole)</text>
    <text x="515" y="105" fill="#f43f5e" font-family="monospace" font-size="16" font-weight="bold">|ψ⟩ = α|0⟩ + β|1⟩</text>
    <!-- Mathematical Banner -->
    <rect x="50" y="30" width="220" height="70" rx="12" fill="rgba(15,23,42,0.8)" stroke="#a855f7" stroke-width="1.5" />
    <text x="160" y="55" fill="#e2e8f0" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">PROBABILITY AMPLITUDE</text>
    <text x="160" y="80" fill="#a855f7" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">|α|² + |β|² = 1</text>
  </svg>`,

  french_revolution: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-gradient-to-br from-amber-950 via-slate-900 to-red-950 rounded-xl">
    <!-- Fortress Bastille Silhouettes -->
    <rect x="180" y="150" width="90" height="230" fill="#334155" />
    <rect x="290" y="180" width="220" height="200" fill="#475569" />
    <rect x="530" y="140" width="90" height="240" fill="#334155" />
    <!-- Battlements -->
    <rect x="175" y="135" width="20" height="15" fill="#1e293b" />
    <rect x="215" y="135" width="20" height="15" fill="#1e293b" />
    <rect x="255" y="135" width="20" height="15" fill="#1e293b" />
    <!-- Flag of Revolution -->
    <g transform="translate(390, 80)">
      <line x1="0" y1="0" x2="0" y2="100" stroke="#f8fafc" stroke-width="4" />
      <rect x="0" y="10" width="25" height="40" fill="#2563eb" />
      <rect x="25" y="10" width="25" height="40" fill="#f8fafc" />
      <rect x="50" y="10" width="25" height="40" fill="#dc2626" />
    </g>
    <!-- Declaration Scroll Banner -->
    <rect x="150" y="340" width="500" height="60" rx="10" fill="rgba(30, 41, 59, 0.9)" stroke="#fbbf24" stroke-width="2" />
    <text x="400" y="365" fill="#fbbf24" font-family="serif" font-size="18" font-weight="bold" text-anchor="middle">"LIBERTÉ, ÉGALITÉ, FRATERNITÉ"</text>
    <text x="400" y="388" fill="#e2e8f0" font-family="sans-serif" font-size="13" text-anchor="middle">14 July 1789 • The Storming of the Bastille • Birth of Democratic Rights</text>
  </svg>`,

  neural_network: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" class="w-full h-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 rounded-xl">
    <!-- Connecting Synapses -->
    <g stroke="#3b82f6" stroke-width="2" opacity="0.4">
      <line x1="180" y1="120" x2="380" y2="90" />
      <line x1="180" y1="120" x2="380" y2="225" />
      <line x1="180" y1="225" x2="380" y2="90" />
      <line x1="180" y1="225" x2="380" y2="225" />
      <line x1="180" y1="225" x2="380" y2="360" />
      <line x1="180" y1="330" x2="380" y2="225" />
      <line x1="180" y1="330" x2="380" y2="360" />
      <line x1="380" y1="90" x2="620" y2="180" />
      <line x1="380" y1="225" x2="620" y2="180" />
      <line x1="380" y1="360" x2="620" y2="270" />
      <line x1="380" y1="225" x2="620" y2="270" />
    </g>
    <!-- Input Layer Nodes -->
    <circle cx="180" cy="120" r="28" fill="#1e40af" stroke="#60a5fa" stroke-width="3" />
    <text x="180" y="125" fill="#f8fafc" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">x₁</text>
    <circle cx="180" cy="225" r="28" fill="#1e40af" stroke="#60a5fa" stroke-width="3" />
    <text x="180" y="230" fill="#f8fafc" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">x₂</text>
    <circle cx="180" cy="330" r="28" fill="#1e40af" stroke="#60a5fa" stroke-width="3" />
    <text x="180" y="335" fill="#f8fafc" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">x₃</text>
    <!-- Hidden Layer Nodes -->
    <circle cx="380" cy="90" r="30" fill="#065f46" stroke="#34d399" stroke-width="3" />
    <text x="380" y="95" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">h₁ (ReLU)</text>
    <circle cx="380" cy="225" r="30" fill="#065f46" stroke="#34d399" stroke-width="3" />
    <text x="380" y="230" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">h₂ (ReLU)</text>
    <circle cx="380" cy="360" r="30" fill="#065f46" stroke="#34d399" stroke-width="3" />
    <text x="380" y="365" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">h₃ (ReLU)</text>
    <!-- Output Layer -->
    <circle cx="620" cy="180" r="32" fill="#86198f" stroke="#e879f9" stroke-width="3" />
    <text x="620" y="185" fill="#f8fafc" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">ŷ₁</text>
    <circle cx="620" cy="270" r="32" fill="#86198f" stroke="#e879f9" stroke-width="3" />
    <text x="620" y="275" fill="#f8fafc" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">ŷ₂</text>
    <!-- Title and Formula -->
    <text x="400" y="40" fill="#60a5fa" font-family="sans-serif" font-size="20" font-weight="800" text-anchor="middle">BACKPROPAGATION &amp; GRADIENT DESCENT</text>
    <rect x="250" y="395" width="300" height="36" rx="8" fill="#1e293b" stroke="#3b82f6" />
    <text x="400" y="418" fill="#93c5fd" font-family="monospace" font-size="15" font-weight="bold" text-anchor="middle">w_new = w_old - η * (∂E/∂w)</text>
  </svg>`
};
