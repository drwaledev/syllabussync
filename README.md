# SyllabusSync — Autonomous Academic Agent & Collision Radar

> **Live Deployment:** [https://syllabussync-weld.vercel.app](https://syllabussync-weld.vercel.app)  
> Built for the **SLAY HACKS** Student AI Hackathon (December 2026).

SyllabusSync transforms disconnected course syllabi into an autonomous, predictive academic copilot. It models workload collisions across multi-course schedules, defuses exam crunches before they happen, and sharpens student understanding through a Socratic "No-Answers" AI drill chamber.

---

## Key Features

1. **AI Syllabus Ingestion Engine**  
   Extracts course parameters, grading criteria, exam schedules, and estimated workload hours from raw syllabus text using **Google Gemini 2.5 Flash**.

2. **Academic Collision Radar**  
   Predicts multi-course workload deadlocks (e.g., 4 major assignments due within 48 hours), assigns a 0–100 Stress Index, and computes autonomous de-confliction advice.

3. **Deliverables Matrix & Kanban**  
   Unified view of all assignments, papers, exams, and labs with difficulty weighting and completion toggles.

4. **Socratic Drill Chamber ("No-Answers AI")**  
   Pedagogical tutor that refuses to give away answers or write code, instead guiding students toward foundational principles and edge-case intuition.

5. **Judge-Ready Zero-Key Mode**  
   Works immediately for instant evaluation, with an optional drawer for custom Google Gemini API keys.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (Apple / Notion minimalist design system)
- **AI Engine:** Google Gemini API (`@google/genai` SDK, `gemini-2.5-flash`)
- **Deployment:** Vercel Production (`https://syllabussync-weld.vercel.app`)

---

## Local Development

```bash
# Clone or navigate to the directory
cd slayhack

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
