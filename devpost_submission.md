# Devpost Submission — SyllabusSync
**Competition:** SLAY HACKS (Student AI Hackathon — Dec 2026)  
**Live Application URL:** [https://syllabussync-weld.vercel.app](https://syllabussync-weld.vercel.app)  
**GitHub Repository:** [https://github.com/drwaledev/syllabussync](https://github.com/drwaledev/syllabussync)  
**Project Thumbnail:** [thumbnail.jpg](file:///c:/Users/Akin/Documents/Unity/reddit/slayhack/thumbnail.jpg)  
**Judges Guide:** [SyllabusSync_Judges_Guide.pdf](file:///c:/Users/Akin/Documents/Unity/reddit/slayhack/SyllabusSync_Judges_Guide.pdf)  

---

## Inspiration
Every semester, university students face the same recurring nightmare: catastrophic deadline collisions where multiple professors unwittingly schedule major exams, project deliverables, and lab reports on the exact same weekend. Traditional to-do apps demand hours of tedious manual data entry with zero predictive workload intelligence, while generic chatbots encourage academic dishonesty by simply writing homework answers. We built **SyllabusSync** to solve both dilemmas by transforming static, fragmented course outlines into an active semester navigation system that predicts academic deadlocks weeks before they happen and deepens student mastery without cheating.

## What it does
SyllabusSync allows students to upload or paste any university syllabus, using AI to extract course details, grading percentages, milestones, and estimated study hours in under three seconds with live progress tracking. The platform models the entire 16-week semester dynamically on an interactive **Academic Collision Radar** that calculates weekly stress scores, warns students of bottleneck weeks (like 50+ hours due in a 48-hour window), and provides autonomous pacing advice on which milestones to pull forward early. It also features a **Socratic Drill Chamber ("No-Answers AI Study Coach")** that guides student intuition through diagnostic questions rather than giving away code, an intelligent course deduplication check, student-editable goals (target grades and early buffer days), and secure Google authentication with personalized private workspaces.

## Meaningful Use of AI & Technologies Used
Rather than acting as a superficial chatbot wrapper, SyllabusSync deploys **Google Gemini 2.5 Flash** (via `@google/genai`) with strict JSON schema enforcement to parse messy, unstructured syllabi into structured data, and utilizes constitutional prompt boundaries to power a Socratic AI coach that strictly refuses to write solutions or code. The web application is engineered with **React 19**, **TypeScript**, and **Tailwind CSS** for an Apple-inspired minimalist aesthetic, uses custom NLP subject-bigram algorithms to detect cross-listed course duplicates, secures user data with **Firebase Authentication** (OAuth 2.0), and is deployed globally on the **Vercel Edge Network**.

## Potential Impact
By forecasting academic crunch weeks up to ten weeks ahead of time, SyllabusSync transforms reactive student panic into proactive planning, directly tackling the acute academic stress cited in over 30% of university dropouts. It models an ethical future for educational AI by proving that artificial intelligence can serve as a powerful executive-function partner that demands critical thinking rather than an academic shortcut. Furthermore, it helps level the playing field for first-generation students who often navigate high-concurrency college course loads without institutional mentorship.

## How we built it
We developed the responsive frontend using React 19, TypeScript, and Tailwind CSS, focusing on clean typography, instant client-state transitions, and accessible high-contrast stress gauges. We integrated Firebase Authentication to provide authentic Google Sign-In with private per-user local storage alongside one-click student demo profiles for judges, authored custom TypeScript modules for subject bi-gram tokenization and continuous 16-week load distribution, and deployed the entire production pipeline to Vercel with zero-delay edge routing.

## Challenges we ran into
Our primary hurdle was handling wildly divergent syllabus formats—from nested markdown outlines to dense tables and conversational prose—which we solved by engineering strict JSON schema extraction prompts with Gemini 2.5 Flash. We also had to prevent accidental duplicates across cross-listed classes with differing course numbers (such as `CS 301` vs `CS 482`), which we resolved by implementing subject bigram token matching. Finally, we fine-tuned constitutional prompt constraints to ensure the Socratic coach never reveals homework answers, and engineered clean session lifecycle handlers so that signing out terminates all Firebase tokens without leaving ghost deliverables.

## Accomplishments that we're proud of
We are proud to have launched a lightning-fast, zero-friction public web application with authentic Google authentication and judge demo accounts that anyone can test immediately. We built a dynamic 16-week schedule engine that models genuine deliverable densities and autonomous pacing recommendations without empty weeks, successfully extracted complex multi-page syllabi in under three seconds, and created an AI educational tool that defends academic integrity by encouraging genuine conceptual effort.

## What we learned
We learned that pairing Gemini 2.5 Flash with structured JSON schema output completely eliminates parsing hallucinations across unstructured real-world academic documents. We also discovered that visualizing semester workload as a continuous temporal curve dramatically reduces student anxiety compared to static checklists, and confirmed that students learn far more effectively when AI acts as an inquisitive Socratic mentor rather than an answer generator.

## What's next for SyllabusSync
Moving forward, we plan to implement direct API integrations with Canvas and Blackboard to auto-sync syllabus changes in real time, add one-click exports to Google Calendar and Apple iCal with automated early-study blocks, introduce anonymized peer study-group collision maps to find shared free study hours, and build voice-interactive Socratic oral exam prep powered by the Gemini Live API.
