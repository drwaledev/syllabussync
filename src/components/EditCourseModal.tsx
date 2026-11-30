import React, { useState } from 'react';
import { X, Lock, Sliders, CheckCircle2, Bookmark, Trash2 } from 'lucide-react';
import type { Course } from '../types';

interface EditCourseModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedCourse: Course) => void;
  onDelete?: (courseId: string) => void;
}

const PALETTE = [
  '#0A84FF', // Blue
  '#5E5CE6', // Purple
  '#30D158', // Green
  '#FF9500', // Orange
  '#FF2D55', // Pink
  '#64D2FF', // Cyan
  '#BF5AF2', // Violet
  '#FFD60A'  // Yellow
];

export const EditCourseModal: React.FC<EditCourseModalProps> = ({
  course,
  isOpen,
  onClose,
  onSave,
  onDelete
}) => {
  if (!isOpen || !course) return null;

  const [color, setColor] = useState(course.color || '#0A84FF');
  const [targetGrade, setTargetGrade] = useState(course.targetGrade || 'A');
  const [personalPriority, setPersonalPriority] = useState<'high' | 'medium' | 'normal'>(
    course.personalPriority || 'high'
  );
  const [targetBufferDays, setTargetBufferDays] = useState(course.targetBufferDays || 2);
  const [personalNotes, setPersonalNotes] = useState(course.personalNotes || '');
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Course = {
      ...course,
      color,
      targetGrade,
      personalPriority,
      targetBufferDays,
      personalNotes
    };
    onSave(updated);
    onClose();
  };

  const handleDeleteCourse = () => {
    if (onDelete) {
      onDelete(course.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-2xl max-w-xl w-full overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="p-6 border-b border-[#E5E5EA] bg-[#FBFBFD] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: color }}
            >
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#1D1D1F]">
                  Customize Course: {course.code}
                </h3>
              </div>
              <p className="text-xs text-[#86868B]">
                Set your personal study goals, target grades, and private notes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#86868B] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
          {/* Section 1: Professor's Syllabus (LOCKED) */}
          <div className="bg-[#F5F5F7] p-4 rounded-2xl border border-[#E5E5EA] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#86868B] uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#86868B]" />
                Professor's Syllabus (Official & Fixed)
              </span>
              <span>Cannot be edited by student</span>
            </div>
            <div className="text-xs space-y-1 text-[#1D1D1F]">
              <div className="font-semibold">{course.code}: {course.name}</div>
              <div className="text-[11px] text-[#86868B]">
                Instructor: {course.professor} • {course.creditHours} Credits • Office Hours: {course.officeHours}
              </div>
            </div>
          </div>

          {/* Section 2: Student Controllable Parameters */}
          <div className="space-y-4">
            <div className="text-[11px] font-bold text-[#0071E3] uppercase tracking-wider flex items-center gap-1">
              <Bookmark className="w-3.5 h-3.5" />
              Your Personal Student Settings
            </div>

            {/* Target Grade & Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-xs font-semibold text-[#1D1D1F] block mb-1.5">
                  Your Target Grade
                </label>
                <div className="flex items-center gap-1.5">
                  {['A+', 'A', 'A-', 'B+', 'Pass'].map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setTargetGrade(grade)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        targetGrade === grade
                          ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-xs'
                          : 'bg-[#FBFBFD] text-[#86868B] border-[#E5E5EA] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {grade}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1D1D1F] block mb-1.5">
                  Personal Course Priority
                </label>
                <select
                  value={personalPriority}
                  onChange={(e) => setPersonalPriority(e.target.value as any)}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E5E5EA] bg-[#FBFBFD] focus:bg-white focus:border-[#0071E3] focus:outline-hidden"
                >
                  <option value="high">High (Core Major Requirement)</option>
                  <option value="medium">Medium (Distribution / Minor)</option>
                  <option value="normal">Normal (Elective)</option>
                </select>
              </div>
            </div>

            {/* Target Early Buffer */}
            <div>
              <label className="text-xs font-semibold text-[#1D1D1F] block mb-1.5">
                Personal Early Completion Goal
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { days: 1, label: '1 Day Early' },
                  { days: 2, label: '2 Days Early' },
                  { days: 3, label: '3 Days Early' }
                ].map((buf) => (
                  <button
                    key={buf.days}
                    type="button"
                    onClick={() => setTargetBufferDays(buf.days)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                      targetBufferDays === buf.days
                        ? 'bg-[#30D158] text-white border-[#30D158] shadow-xs'
                        : 'bg-[#FBFBFD] text-[#86868B] border-[#E5E5EA] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {buf.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#86868B] mt-1">
                Aiming to finish early defuses unexpected deadline crunches before the professor's cut-off.
              </p>
            </div>

            {/* Folder Tag Color */}
            <div>
              <label className="text-xs font-semibold text-[#1D1D1F] block mb-1.5">
                Personal Notebook Tag Color
              </label>
              <div className="flex items-center gap-2">
                {PALETTE.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`w-7 h-7 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                      color === c ? 'scale-115 ring-2 ring-offset-2 ring-[#0071E3]' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c }}
                  >
                    {color === c && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal Study Strategy / Notes */}
            <div>
              <label className="text-xs font-semibold text-[#1D1D1F] block mb-1.5">
                Your Private Study Strategy & Reminders
              </label>
              <textarea
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                placeholder="e.g., Study group meets Tuesdays at 7 PM. Review lecture slides before Wednesday labs..."
                rows={3}
                className="w-full text-xs p-3 rounded-xl border border-[#E5E5EA] bg-[#FBFBFD] focus:bg-white focus:border-[#0071E3] focus:outline-hidden resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Footer Save & Delete Button */}
          <div className="pt-4 border-t border-[#F2F2F7] flex items-center justify-between">
            {onDelete && (
              <div>
                {showConfirmDelete ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#FF3B30]">Remove course?</span>
                    <button
                      type="button"
                      onClick={handleDeleteCourse}
                      className="px-3 py-1.5 rounded-lg bg-[#FF3B30] text-white text-xs font-bold hover:bg-[#D70015] transition-colors cursor-pointer"
                    >
                      Yes, Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowConfirmDelete(false)}
                      className="px-2 py-1.5 text-xs text-[#86868B] hover:text-[#1D1D1F]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfirmDelete(true)}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#FF3B30] hover:text-[#D70015] p-1.5 rounded-lg hover:bg-[#FF3B30]/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Course</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                Save Course Settings
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
