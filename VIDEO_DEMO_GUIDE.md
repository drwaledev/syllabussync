# SyllabusSync — Video Demonstration & Testing Guide

This guide gives you real academic data to test with and a complete 2-minute recording script for your **SLAY HACKS** hackathon video submission.

---

## 🌐 Live Production Application
👉 **[https://syllabussync-weld.vercel.app](https://syllabussync-weld.vercel.app)**

---

## 📁 1. Real University Syllabi Ready to Test

We have prepared 3 real-world university syllabus files in your workspace under:
`c:\Users\Akin\Documents\Unity\reddit\slayhack\demo_syllabi\`

1. **[Stanford CS 229: Machine Learning](file:///c:/Users/Akin/Documents/Unity/reddit/slayhack/demo_syllabi/Stanford_CS229_Machine_Learning_Syllabus.txt)**
   - *Faculty:* Prof. Andrew Ng & Dr. Anand Avati (Stanford University)
   - *Deliverables:* 4 Problem Sets, Midterm Theory Exam, Capstone Research Project (40%), Poster Session.
2. **[MIT 6.006: Introduction to Algorithms](file:///c:/Users/Akin/Documents/Unity/reddit/slayhack/demo_syllabi/MIT_6006_Algorithms_Syllabus.txt)**
   - *Faculty:* Prof. Erik Demaine & Prof. Srini Devadas (MIT)
   - *Deliverables:* 5 Problem sets in Python/LaTeX, 2 Midterm Quizzes, Final Comprehensive Exam.
3. **[Harvard CS 50: Introduction to Computer Science](file:///c:/Users/Akin/Documents/Unity/reddit/slayhack/demo_syllabi/Harvard_CS50_Computer_Science_Syllabus.txt)**
   - *Faculty:* Prof. David J. Malan (Harvard University)
   - *Deliverables:* 9 Problem Sets (C, Python, SQL, Flask), Mid-term Exam, Final Capstone Project.

---

## 🎬 2. Complete Feature Walkthrough & Verification Steps

### Step A: Clean Landing Page & Google Authentication
1. Open [https://syllabussync-weld.vercel.app](https://syllabussync-weld.vercel.app).
2. Note the clean, distraction-free landing page with concise benefits and simple English.
3. Click **"Try It Now"** to test with a clean slate, or click **"Continue with Google"** / **"Sign In with Google"** to experience personalized user workspaces.
4. *For Judges & Quick Demos:* The Google modal includes both live **Firebase Google Sign-In** and instant **1-Click Student Demo Accounts** (e.g. Alex Chen - CS Major) so anyone can test without barriers.

### Step B: Upload Syllabus & Extraction Indicator
1. Click **"+ Add Course"** in the top navigation.
2. Select or upload any syllabus (e.g. `Stanford_CS229_Machine_Learning_Syllabus.txt` or click a quick sample preset).
3. Click **"Extract Course Details"**.
4. A step-by-step progress indicator tracks the parsing in real time and displays a prominent green checkmark **"Extraction Complete! Ready to review."** so users never wonder if the AI is still processing.

### Step C: Intelligent Duplicate Course Prevention
1. Try uploading `Stanford CS 229` or an alias covering the same course subject.
2. SyllabusSync immediately detects that this course already exists in your schedule (using code normalization, subject bigrams, and instructor matching).
3. It displays an amber warning banner: **"Duplicate Course Detected"** explaining the match and offers a 1-click button to **"Update Existing Course Schedule Instead"** rather than creating a cluttered duplicate.

### Step D: Dynamic 16-Week Stress Engine
1. Click **"Weekly Schedule"**.
2. Notice the horizontal week selector rail (Weeks 1 through 16).
3. Click on any week (e.g., Week 3, Week 8, Week 11, Week 14):
   - **No empty weeks:** Every single week dynamically displays expected workload hours, stress score, active assignments, and custom AI study advice.
   - Week 14 highlights a high-stress collision crunch (50+ hours of deliverables due in 48 hours) with autonomous pacing recommendations to defuse the bottleneck.

### Step E: Student Course Personalization & Course Deletion
1. In the course header or course list, click on any course (or click the settings icon).
2. Open **"Customize My Settings"**:
   - **Professor's Syllabus (Locked):** Course code, title, instructor, and exam schedule remain locked to preserve institutional truth.
   - **Student Controllable:** Set your personal target grade (e.g., `A`, `A-`), early completion buffer (e.g., finish 2 or 3 days early), accent color, and personal study notes.
   - **Drop / Delete Course:** Click **"Delete Course"** to remove the course and automatically recalculate the entire 16-week semester schedule.

### Step F: All Tasks (Deliverables Matrix)
1. Click **"All Tasks"** in the navigation bar.
2. Simple English tabs: **All Items**, **To Do**, **Finished**, **Projects**, **Exams**, **Labs**.
3. Click any task checkmark: celebrate with instant confetti, marking tasks done and updating overall semester completion.

### Step G: AI Study Coach (Socratic Drill Chamber)
1. Click **"AI Study Coach"**.
2. Select any enrolled course.
3. Ask a question or click a suggested prompt chip.
4. **Pedagogical AI design:** The AI coach refuses to hand out cheap answers or generated homework code. Instead, it asks thought-provoking questions, probes edge cases, and guides the student to true conceptual mastery.

---

## 🎙️ 3. Winning 2-Minute Video Recording Script

| Time | What to Show on Screen | What to Say (Script) |
|---|---|---|
| **0:00 - 0:20** | Start on the landing page at `https://syllabussync-weld.vercel.app` | *"Hi! I'm presenting SyllabusSync for SLAY HACKS. As university students, we juggle 4 to 6 syllabi scattered across messy PDFs. The biggest cause of burnout isn't hard homework—it's catastrophic deadline collisions where multiple professors schedule exams and major projects on the exact same weekend."* |
| **0:20 - 0:40** | Click **"Sign In with Google"** / select Demo Account, show personalized workspace | *"We built SyllabusSync with a personified experience. Every student signs in with Google and gets an isolated, personalized workspace tailored to their exact degree plan and pace."* |
| **0:40 - 1:00** | Click **"+ Add Course"**, upload `Stanford CS 229`, show extraction progress and duplicate check | *"Watch how easy it is to add a course. I upload a real Stanford syllabus, and our Gemini extractor instantly parses professor details, grading weights, and deadlines. Notice the real-time progress indicator, and our smart deduplication engine that stops students from accidentally uploading duplicate courses."* |
| **1:00 - 1:25** | Click **"Weekly Schedule"**, scrub across weeks, click **Week 14** | *"Here is our dynamic 16-week schedule engine. Every single week models expected workload and stress. In Week 14, our Collision Radar spots a 94% deadlock—51 hours of assignments due simultaneously. Instead of letting students crash, Gemini gives autonomous de-confliction advice on which tasks to pull forward."* |
| **1:25 - 1:45** | Click **"Customize My Settings"** on a course, adjust target grade/buffer, show Drop Course | *"Students can customize their own parameters—like setting an early completion buffer or target grade—while the professor's official schedule remains locked. And dropping a course instantly recalibrates the entire semester."* |
| **1:45 - 2:00** | Jump to **"AI Study Coach"** (Socratic mode) and conclude | *"Finally, our AI Study Coach practices Socratic questioning—refusing to give away cheap answers, and instead drilling edge cases so students actually learn. Live right now on Vercel. Thank you!"* |
