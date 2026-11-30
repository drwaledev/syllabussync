import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, Sparkles, AlertCircle, ArrowRight, Loader2, Check, ShieldAlert } from 'lucide-react';
import type { Course, Assignment } from '../types';
import { gemini } from '../geminiService';
import { detectDuplicateCourse, type DuplicateDetectionResult } from '../courseDeduplication';

interface SyllabusUploaderProps {
  existingCourses?: Course[];
  existingAssignments?: Assignment[];
  onSyllabusParsed: (course: Course, assignments: Assignment[], overwriteExistingId?: string) => void;
  onClose?: () => void;
}

const SAMPLE_SYLLABI = [
  {
    title: 'Stanford CS 229: Machine Learning',
    badge: 'Stanford',
    color: '#0A84FF',
    text: `STANFORD UNIVERSITY - CS 229: Machine Learning
Instructors: Prof. Andrew Ng, Dr. Anand Avati | 4.0 Units

Grading Breakdown:
- Problem Set 1: Supervised Learning (10%) - Due Week 3 (Oct 16)
- Problem Set 2: Support Vector Machines (10%) - Due Week 6 (Nov 6)
- Midterm Exam (15%) - Week 8 (Nov 17)
- Problem Set 3: Deep Learning (10%) - Due Week 10 (Dec 4)
- Term Capstone Research Project (40%) - Due Week 14 (Dec 18)
- Problem Set 4 (10%) - Due Week 12
- Participation (5%)

Workload: 18-22 hours per problem set.`
  },
  {
    title: 'MIT 6.006: Introduction to Algorithms',
    badge: 'MIT',
    color: '#5E5CE6',
    text: `MASSACHUSETTS INSTITUTE OF TECHNOLOGY - 6.006: Introduction to Algorithms
Instructors: Prof. Erik Demaine, Prof. Srini Devadas | 12 Units

Grading Policy:
- Problem Sets (Theory & Python): 30%
- Midterm Quiz 1 (Sorting, BSTs): 15% - Week 6 (March 12)
- Midterm Quiz 2 (Shortest Paths, Dijkstra): 15% - Week 12 (April 23)
- Final Comprehensive Exam: 30% - Week 15 (May 18)
- Attendance & Recitations: 10%

Workload: 14-16 hours per problem set.`
  },
  {
    title: 'Harvard CS 50: Computer Science',
    badge: 'Harvard',
    color: '#30D158',
    text: `HARVARD UNIVERSITY - CS 50: Introduction to Computer Science
Instructor: Prof. David J. Malan | 4.0 Credits

Assessment Breakdown:
- Problem Sets in C, Python & SQL (50%) - Due Weeks 3, 5, 7, 10, 12
- Mid-Term Examination (20%) - Week 8 (Oct 23)
- Final Software Capstone Project (25%) - Due Week 14 (Dec 4)
- Labs & Quizzes (5%)`
  }
];

export const SyllabusUploader: React.FC<SyllabusUploaderProps> = ({ 
  existingCourses = [],
  existingAssignments = [],
  onSyllabusParsed, 
  onClose 
}) => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [parseStatus, setParseStatus] = useState<string>('');
  const [isDone, setIsDone] = useState(false);
  const [parsedResult, setParsedResult] = useState<{ course: Course; assignments: Assignment[] } | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<DuplicateDetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectSample = (sampleText: string) => {
    setInputText(sampleText);
    setParsedResult(null);
    setDuplicateWarning(null);
    setIsDone(false);
    setError(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsDone(false);
    setDuplicateWarning(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setInputText(content);
    };
    reader.onerror = () => {
      setError('Could not read file. Please copy and paste the text instead.');
    };
    reader.readAsText(file);
  };

  const handleRunAIParse = async () => {
    if (!inputText.trim()) {
      setError('Please paste your syllabus text, upload a file, or click a sample course above.');
      return;
    }

    setIsAnalyzing(true);
    setIsDone(false);
    setDuplicateWarning(null);
    setError(null);
    setAnalysisProgress(20);
    setParseStatus('Reading syllabus text...');

    try {
      const timer1 = setTimeout(() => {
        setAnalysisProgress(55);
        setParseStatus('Finding course name, professor, and grade breakdown...');
      }, 600);

      const timer2 = setTimeout(() => {
        setAnalysisProgress(85);
        setParseStatus('Extracting exam dates and homework deadlines...');
      }, 1200);

      const result = await gemini.extractSyllabus(inputText);
      clearTimeout(timer1);
      clearTimeout(timer2);

      setAnalysisProgress(100);
      setParsedResult(result);
      setIsDone(true);
      setParseStatus('Extraction complete! Checking for schedule duplicates...');

      // Run duplicate detection against existing courses
      const dupCheck = detectDuplicateCourse(
        result.course,
        result.assignments,
        existingCourses,
        existingAssignments
      );

      if (dupCheck.isDuplicate) {
        setDuplicateWarning(dupCheck);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to extract syllabus data.';
      setError(message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirmImport = (overwrite: boolean = false) => {
    if (!parsedResult) return;
    const overwriteId = overwrite && duplicateWarning?.matchedCourse ? duplicateWarning.matchedCourse.id : undefined;
    onSyllabusParsed(parsedResult.course, parsedResult.assignments, overwriteId);
    if (onClose) onClose();
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-2xl overflow-hidden max-w-3xl w-full mx-auto">
      {/* Header */}
      <div className="p-6 border-b border-[#E5E5EA] bg-[#FBFBFD] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5 text-[#0071E3]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">
              Add a Course (Upload Syllabus)
            </h2>
            <p className="text-xs text-[#86868B]">
              AI reads your syllabus and checks for duplicates to keep your schedule accurate.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F] px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors cursor-pointer"
          >
            Close
          </button>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Sample Real Courses */}
        <div>
          <label className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block mb-2">
            Try a Real University Course:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SAMPLE_SYLLABI.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSample(sample.text)}
                className="text-left p-3 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] hover:bg-white hover:border-[#0071E3] hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: sample.color }}
                  />
                  <span className="text-[11px] font-bold text-[#86868B] uppercase">
                    {sample.badge}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate">
                  {sample.title}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Text Input & Drag/Drop Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
              Paste Syllabus Text or Upload File
            </label>
            <label className="text-xs font-semibold text-[#0071E3] hover:underline cursor-pointer flex items-center gap-1">
              <UploadCloud className="w-3.5 h-3.5" />
              Upload .txt / .md
              <input
                type="file"
                accept=".txt,.md,.pdf"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setParsedResult(null);
              setDuplicateWarning(null);
              setIsDone(false);
            }}
            placeholder="Paste your course syllabus here (course info, homework schedule, midterm and final dates, grade breakdown)..."
            rows={6}
            className="w-full text-xs font-mono p-3.5 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] focus:bg-white focus:border-[#0071E3] focus:outline-hidden transition-all resize-y leading-relaxed"
          />
        </div>

        {/* Action Button & Live Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs text-[#86868B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FF9500]" />
              <span>Duplicate detection active • Prevents double-counting your exams</span>
            </div>

            <button
              type="button"
              onClick={handleRunAIParse}
              disabled={isAnalyzing || !inputText.trim()}
              className="px-5 py-2.5 rounded-xl bg-[#0071E3] text-white text-xs font-semibold flex items-center gap-2 hover:bg-[#0077ED] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Reading Syllabus...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Extract Course Deadlines
                </>
              )}
            </button>
          </div>

          {/* Progress Bar when running */}
          {isAnalyzing && (
            <div className="space-y-1.5 p-3.5 bg-[#0071E3]/5 border border-[#0071E3]/20 rounded-2xl">
              <div className="flex items-center justify-between text-xs text-[#0071E3] font-medium">
                <span className="flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {parseStatus}
                </span>
                <span>{analysisProgress}%</span>
              </div>
              <div className="w-full bg-[#0071E3]/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0071E3] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Extraction DONE Alert */}
          {isDone && !error && !duplicateWarning && (
            <div className="p-4 bg-[#30D158]/10 border border-[#30D158]/30 rounded-2xl flex items-center justify-between gap-3 text-xs text-[#1D1D1F] animate-fade-in">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#30D158] text-white flex items-center justify-center font-bold">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#1D1D1F]">
                    Extraction Complete!
                  </div>
                  <div className="text-[11px] text-[#86868B]">
                    Successfully extracted {parsedResult?.assignments.length || 0} assignments and exams. No duplicates found.
                  </div>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold text-[#30D158] bg-white px-2.5 py-1 rounded-full border border-[#30D158]/30">
                Ready to Save
              </span>
            </div>
          )}

          {/* DUPLICATE WARNING BANNER */}
          {duplicateWarning && (
            <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl space-y-3 animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-[#B45309] uppercase tracking-wide">
                    Duplicate Course Detected
                  </h4>
                  <p className="text-xs text-[#92400E] leading-relaxed">
                    {duplicateWarning.reason}
                  </p>
                  <p className="text-[11px] text-[#92400E]/80">
                    Adding this again would double-count your study hours and distort your stress radar.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleConfirmImport(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Update Existing Course Schedule Instead
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 bg-[#FF3B30]/5 border border-[#FF3B30]/20 rounded-2xl text-xs text-[#FF3B30] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Parsed Result Preview */}
        {parsedResult && !duplicateWarning && (
          <div className="border border-[#E5E5EA] bg-[#FBFBFD] rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#30D158]" />
                <div>
                  <h4 className="text-sm font-bold text-[#1D1D1F]">
                    {parsedResult.course.code}: {parsedResult.course.name}
                  </h4>
                  <p className="text-xs text-[#86868B]">
                    Professor: {parsedResult.course.professor} • {parsedResult.course.creditHours} Credits • {parsedResult.assignments.length} Deliverables Found
                  </p>
                </div>
              </div>
              <span
                className="px-2.5 py-1 text-[11px] font-bold rounded-full text-white"
                style={{ backgroundColor: parsedResult.course.color }}
              >
                {parsedResult.course.code}
              </span>
            </div>

            {/* Deliverables snippet */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                Exams & Assignments Discovered:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {parsedResult.assignments.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 bg-white rounded-xl border border-[#E5E5EA] text-xs space-y-1 shadow-2xs"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#1D1D1F]">
                      <span className="truncate pr-2">{item.title}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-black/5 font-mono">
                        {item.weightPercentage}% of grade
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#86868B]">
                      <span>Due: {item.dueDate}</span>
                      <span>~{item.estimatedHours} hrs study</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Confirm button */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => handleConfirmImport(false)}
                className="px-6 py-3 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Add Course to Schedule</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
