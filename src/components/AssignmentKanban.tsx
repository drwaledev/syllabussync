import React, { useState } from 'react';
import { CheckCircle2, Circle, Calendar } from 'lucide-react';
import type { Assignment } from '../types';

interface AssignmentKanbanProps {
  assignments: Assignment[];
  onToggleComplete: (id: string) => void;
}

export const AssignmentKanban: React.FC<AssignmentKanbanProps> = ({ 
  assignments, 
  onToggleComplete 
}) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filtered = assignments.filter(a => {
    if (filterType === 'all') return true;
    if (filterType === 'pending') return !a.completed;
    if (filterType === 'completed') return a.completed;
    return a.type === filterType;
  });

  const getDifficultyBadge = (diff: Assignment['difficulty']) => {
    switch (diff) {
      case 'critical':
        return <span className="text-[10px] font-bold text-[#E11D48] bg-[#FFE4E6] px-2 py-0.5 rounded-full border border-[#FECDD3]">Major Exam</span>;
      case 'high':
        return <span className="text-[10px] font-bold text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded-full border border-[#FDE68A]">Heavy</span>;
      case 'medium':
        return <span className="text-[10px] font-bold text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded-full border border-[#BFDBFE]">Standard</span>;
      default:
        return <span className="text-[10px] font-bold text-[#059669] bg-[#D1FAE5] px-2 py-0.5 rounded-full border border-[#A7F3D0]">Light</span>;
    }
  };

  return (
    <div className="bg-white border border-[#E5E5EA] rounded-3xl p-4 sm:p-7 shadow-xs space-y-5 sm:space-y-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-[#F2F2F7] pb-4 sm:pb-5">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#1D1D1F] tracking-tight flex items-center gap-2">
            Assignments & Deadlines
          </h2>
          <p className="text-xs text-[#86868B]">
            All your semester exams, homework, and projects in one organized list
          </p>
        </div>

        {/* Filter Badges in simple English - Horizontally scrollable on mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none flex-nowrap sm:flex-wrap">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'pending', label: 'To Do' },
            { id: 'completed', label: 'Finished' },
            { id: 'project', label: 'Projects' },
            { id: 'exam', label: 'Exams' },
            { id: 'lab', label: 'Labs' }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                filterType === f.id
                  ? 'bg-[#1D1D1F] text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Deliverables */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
              item.completed 
                ? 'bg-[#F5F5F7]/70 border-[#E5E5EA] opacity-60' 
                : 'bg-white border-[#E5E5EA] hover:border-[#0071E3]/40 shadow-xs'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span 
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: item.courseColor }}
                >
                  {item.courseCode}
                </span>
                {getDifficultyBadge(item.difficulty)}
              </div>

              <h3 className={`text-xs font-bold leading-snug ${
                item.completed ? 'line-through text-[#86868B]' : 'text-[#1D1D1F]'
              }`}>
                {item.title}
              </h3>

              <div className="flex items-center gap-3 text-[11px] text-[#86868B]">
                <span className="flex items-center gap-1 font-medium">
                  <Calendar className="w-3 h-3" />
                  Due {item.dueDate}
                </span>
                <span>~{item.estimatedHours} hrs study</span>
              </div>

              {item.notes && (
                <p className="text-[11px] text-[#86868B] line-clamp-2 italic bg-[#FBFBFD] p-2 rounded-xl border border-[#E5E5EA]">
                  "{item.notes}"
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-[#F2F2F7] flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded-md">
                {item.weightPercentage}% of final grade
              </span>

              <button
                type="button"
                onClick={() => onToggleComplete(item.id)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                {item.completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
                    <span className="text-[#30D158]">Done</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-[#86868B]" />
                    <span>Mark Done</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
