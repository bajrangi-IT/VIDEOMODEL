# EduMotion AI (LessonForge) — AI Educational Video Generation Platform

> **An AI-powered educational video engine that turns PDFs, PowerPoint presentations, notes, and textbook chapters into engaging narrated video lessons, visual explanations, subtitles, quizzes, and scrollable frame animations.**

---

## 🌟 Overview & Positioning

Instead of competing as a generic text-to-video platform, **EduMotion AI (LessonForge)** is built specifically for **teachers, students, tutors, schools, coaching institutes, and educational content creators**.

The platform uses a 100% open-source AI architecture to understand uploaded educational material, generate structured lesson plans, divide lessons into storyboard scenes, synthesize visuals and diagrams with **FLUX Dev**, generate motion video scenes with **LTX Video / CogVideoX / Wan 2.2**, add teacher-style narration (**XTTS v2 / Kokoro / Piper**), generate subtitles (**Whisper ASR**), compose ambient scores (**MusicGen**), and generate interactive assessments.

### Main User Journey
```text
Upload PDF / PPT / Chapter / Notes / Text Prompt
            ↓
AI reads and understands the content (Qwen 3)
            ↓
AI generates 10-column lesson plan and scene breakdown
            ↓
User reviews and edits the script/storyboard
            ↓
AI creates educational visuals, diagrams, and animations (FLUX Dev)
            ↓
AI generates narration, subtitles, and music (XTTS v2 + Whisper + MusicGen)
            ↓
AI combines all elements into a complete lesson video (LTX / CogVideoX / Wan 2.2 + FFmpeg)
            ↓
Quiz and interactive learning activities are generated
            ↓
User previews, edits timeline, downloads MP4, or shares as an Interactive Scrollable Lesson
```

---

## ⚡ Special Feature 1: Open-Source AI API Keys & Custom Server Manager
**Requirement:** *"ADD SPACE FOR ADDING API KEYS FROM OPEN SOURCE BASED APIS LATER..."*

EduMotion AI includes a dedicated **Open-Source AI API & Models Manager** accessible from:
- The **"⚡ Open-Source APIs"** button in the main header navigation.
- The direct settings page: `/settings/api-keys`.
- The Admin Dashboard `/admin` under **"Open-Source AI API Keys Hub"**.

### Supported Open-Source Models & Custom Endpoints:
1. **Qwen 3 (Lesson Planner & Scripting LLM):** Supports local **Ollama** (`http://localhost:11434/api/generate`), **HuggingFace Inference Endpoints**, **vLLM GPU Clusters**, or any custom OpenAI-compatible server.
2. **FLUX Dev (Educational Diagram & Illustration Engine):** Supports **Replicate** (`black-forest-labs/flux-1-dev`), local **ComfyUI** WebSocket servers, **HuggingFace APIs**, or custom GPU worker nodes.
3. **Open-Source Video Engines:**
   - **LTX Video:** Fast Mode (~15-30s render for short revision summaries).
   - **CogVideoX:** Education Mode (~60s balanced render for standard classroom lessons).
   - **Wan 2.2:** Cinematic Mode (~90s premium render for high-resolution course explainers).
4. **Voice, Speech & Audio Engines:**
   - **XTTS v2 / Kokoro / Piper:** High-quality teacher voiceovers with tone controls (`Friendly teacher`, `Professional instructor`, `Energetic presenter`, `Calm narrator`, `Child-friendly voice`).
   - **Whisper ASR:** Word-level timestamps, captions, and SRT/VTT subtitle files.
   - **MusicGen:** Educational background ambient music scoring.

> **Tip:** You can toggle **"Simulated High-Fidelity Demo Pipeline"** on/off in the API Key Manager to test and present complete educational video projects instantly without requiring external API keys.

---

## 🎨 Special Feature 2: Stunning Video-to-Scrollable-Animation Conversion
**Requirement:** *"CREATE THE WEBSITE MOST STUNNING OF VISUALS OF VIDEO CONVERTED CONVERT IT INTO FRAMES THEN INTO SCROLLABLE ANIMATION"*

A centerpiece differentiator of EduMotion AI is the **Stunning Frame-by-Frame Scrollable Animation Engine**:
- **Why Scrollable Animations Work Better:** Rather than passive video watching, scrollable frame lessons convert an educational video into **high-resolution visual SVG frames** (60 FPS educational graphics, molecular models, and formulas).
- **Interactive Student Control:** Students can scroll down at their own pace: scrolling forward advances visual diagrams, reveals synced voiceover captions, highlights key mathematical/scientific formulas, and triggers **Interactive Quiz Checkpoint Popups** at scene boundaries.
- **Where to Experience It:**
  1. **Homepage Interactive Feature (`/`):** Try the live frame scrubber and scrollable lesson right on the home landing page.
  2. **Dedicated Showcase Page (`/showcase`):** Explore preloaded educational lessons converted into scrollable animations.
  3. **In-App Studio (`/project/[id]`):** Inside any project's Studio, click **"Scrollable Frame Lesson Mode"** to present or export the lesson as a standalone scrollable web package.

---

## 👩‍🏫 Target Users & Specialized Workflows

1. **Teachers & Educators:** Convert lesson notes, PowerPoint slides, and textbook chapters into structured video lessons, editable 10-column lesson plans, subtitles, and printable quizzes.
2. **Students:** Simplify difficult textbook chapters into visual learning videos, review diagrams in Scrollable Frame Mode, and test understanding with interactive flashcards.
3. **Tutors & Coaching Institutes:** Produce subject-specific educational content at scale in Education Mode (CogVideoX) with score tracking and custom watermarks.
4. **Educational Content Creators:** Produce high-resolution explainer videos in Cinematic Mode (Wan 2.2) with export support for 16:9 YouTube, 9:16 Shorts/Reels, and 1:1 Social Media formats.
5. **Schools, Colleges & EdTech Platforms:** Role-based access control (Student, Teacher/Creator, Institution Admin, Platform Admin), GPU worker queue monitoring, and custom open-source server deployment.

---

## 🛠️ Key Platform Modules

- **Authentication & Instant Role Switcher:** Switch instantly between `Student`, `Teacher / Creator`, `Institution Admin`, and `Platform Admin` in the top navigation bar.
- **Content Input Module (`/create`):** Support for PDF (.pdf), PowerPoint (.pptx), DOCX/Notes text, Manual topic input, and YouTube-style explainer prompts.
- **Editable AI Lesson Plan & Storyboard (`/project/[id]`):** Complete 10-column editable table:
  - Scene Number • Scene Title • Duration • Narration Script • Visual Description • On-Screen Text & Formula • Diagram Requirement • Animation Prompt • Subtitle Text • Quiz Trigger.
- **Interactive Video Studio (`/project/[id]`):**
  - **MP4 Educational Video Player:** Interactive quiz pause checkpoints and volume controls.
  - **Scrollable Frame Lesson Mode:** Frame filmstrip and interactive visual scrubber.
  - **Subtitle Customizer:** Sans/Serif/Mono font selector, position controls, and amber keyword highlights.
- **Central Quiz & Assessment Hub (`/quizzes`):**
  - Multiple-choice, True/False, Fill-in-the-blank, Short-answer, and Match-the-following questions.
  - Teacher Quiz Editor & Student Attempt Mode with instant percentage scorecards and export to **CSV, JSON, or PDF**.
- **Multi-Track Timeline Editor:**
  - Drag-and-drop duration controls for AI Video Scenes, Teacher Narration, Whisper Captions, and Quiz Triggers.
  - Narration & MusicGen volume mixers, watermark/logo toggle, and aspect ratio selector (`16:9`, `9:16`, `1:1`).
- **Admin Control Center (`/admin`):**
  - Live NVIDIA RTX 4090 / A100 / H100 GPU worker monitoring, VRAM meters, queue lengths, user management, and API usage analytics.

---

## 🚀 Getting Started & Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm start
```

---

## 📁 Repository Structure
```text
/src
  ├── app/
  │    ├── page.tsx               # Home Page & Frame-to-Scrollable-Animation Hero Showcase
  │    ├── showcase/page.tsx      # Dedicated Scrollable Animation Conversion Showcase
  │    ├── dashboard/page.tsx     # User Dashboard, Stats & Filterable Project Library
  │    ├── create/page.tsx        # Content Input Module & New Lesson Wizard
  │    ├── project/[id]/page.tsx  # Interactive Lesson Studio (Plan, Storyboard, Player, Timeline)
  │    ├── quizzes/page.tsx       # Central Quiz & Assessment Hub
  │    ├── admin/page.tsx         # Platform Admin Panel & GPU Worker Monitoring
  │    └── settings/api-keys/     # Dedicated Open-Source AI API Keys Settings Hub
  ├── components/
  │    ├── navbar/Navbar.tsx      # Top Nav with Instant Role Switcher & Open-Source API Button
  │    ├── modals/OpenSourceApiModal.tsx  # Open-Source API Keys & Custom Endpoints Modal
  │    ├── scrollable/            # FrameScrollableAnimation (Scrollable Frame Animation Engine)
  │    └── studio/                # LessonPlanEditor, StoryboardEditor, PipelineTracker, Player, Quizzes, Timeline
  ├── context/AppContext.tsx      # Persistent App State & LocalStorage Synchronization
  ├── data/                       # Preloaded Mock Educational Projects, SVG Diagrams & Default Configs
  └── types/index.ts              # TypeScript Interfaces for Users, Roles, Projects, Quizzes, APIs & Workers
```

---

## 📄 License
MIT License. Built for educational independence with open-source AI models.
