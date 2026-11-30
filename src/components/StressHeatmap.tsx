import React from 'react';
import { Flame, Sparkles, Zap, Calendar, CheckCircle, Clock, BookOpen, AlertTriangle } from 'lucide-react';
import type { StressCollisionAlert } from '../types';

interface StressHeatmapProps {
  alerts: StressCollisionAlert[];
  onSelectWeek: (week: number) => void;
  selectedWeek: number;
}

export const StressHeatmap: React.FC<StressHeatmapProps> = ({ 
  alerts, 
  onSelectWeek,
  selectedWeek 
}) => {
  // Find current week alert or default to first
  const currentAlert = alerts.find(a => a.weekNumber === selectedWeek) || alerts[0] || {
    weekNumber: selectedWeek,
    startDate: '2026-12-01',
    endDate: '2026-12-07',
    stressScore: 20,
    level: 'normal',
    reason: 'Standard semester study week.',
    totalHours: 12,
    itemsDue: [],
    mitigationAdvice: 'Maintain a steady daily review rhythm.'
  };

  const getStatusBadge = (level: StressCollisionAlert['level']) => {
    switch (level) {
      case 'severe':
        return (
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-[#E11D48] text-white flex items-center gap-1.5 shadow-2xs">
            <Flame className="w-3.5 h-3.5" />
            Heavy Crunch (High Overlap)
          </span>
        );
      case 'high':
        return (
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-[#D97706] text-white flex items-center gap-1.5 shadow-2xs">
            <AlertTriangle className="w-3.5 h-3.5" />
            Demanding (Major Milestones)
          </span>
        );
      case 'moderate':
        return (
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-[#0071E3] text-white flex items-center gap-1.5 shadow-2xs">
            <Zap className="w-3.5 h-3.5" />
            Moderate Load
          </span>
        );
      default:
        return (
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-[#059669] text-white flex items-center gap-1.5 shadow-2xs">
            <CheckCircle className="w-3.5 h-3.5" />
            Light & Balanced
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-[#E5E5EA] rounded-3xl p-4 sm:p-7 shadow-xs space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-[#F2F2F7] pb-4 sm:pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF1F2] border border-[#FFE4E6] flex items-center justify-center text-[#E11D48] shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1D1D1F] tracking-tight">
              Workload & Exam Stress Radar
            </h2>
            <p className="text-xs text-[#86868B]">
              Full 16-week semester forecast. See exactly what to expect each week across all your courses.
            </p>
          </div>
        </div>

        {/* Quick jump to peak crunch */}
        {alerts.some(a => a.level === 'severe') && (
          <button
            type="button"
            onClick={() => {
              const peak = alerts.find(a => a.level === 'severe');
              if (peak) onSelectWeek(peak.weekNumber);
            }}
            className="w-full sm:w-auto px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#FFE4E6] text-[#E11D48] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#FFE4E6] transition-colors cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Jump to Peak Crunch (Week {alerts.find(a => a.level === 'severe')?.weekNumber})</span>
          </button>
        )}
      </div>

      {/* 16-Week Horizontal Selector Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider">
            Select Any Academic Week:
          </label>
          <span className="text-[11px] text-[#86868B]">
            Showing Week {selectedWeek} of {alerts.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
          {alerts.map((wk) => {
            const isSelected = selectedWeek === wk.weekNumber;
            const isSevere = wk.level === 'severe';
            const isHigh = wk.level === 'high';
            const isModerate = wk.level === 'moderate';

            return (
              <button
                key={wk.weekNumber}
                type="button"
                onClick={() => onSelectWeek(wk.weekNumber)}
                className={`py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center min-w-[50px] sm:min-w-[62px] border ${
                  isSelected 
                    ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm' 
                    : isSevere
                    ? 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3] hover:bg-[#FFE4E6]'
                    : isHigh
                    ? 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A] hover:bg-[#FEF3C7]'
                    : 'bg-[#F5F5F7] text-[#86868B] border-[#E5E5EA] hover:text-[#1D1D1F]'
                }`}
              >
                <span className="text-[10px] opacity-80">Wk</span>
                <span className="text-sm font-black">{wk.weekNumber}</span>
                <span className={`w-2 h-2 rounded-full mt-1 ${
                  isSevere 
                    ? 'bg-[#E11D48] animate-pulse' 
                    : isHigh
                    ? 'bg-[#D97706]'
                    : isModerate
                    ? 'bg-[#0071E3]'
                    : 'bg-[#30D158]'
                }`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Weekly Content Card */}
      <div className={`p-4 sm:p-7 rounded-3xl border transition-all ${
        currentAlert.level === 'severe' 
          ? 'bg-[#FFF1F2]/50 border-[#FECDD3]' 
          : currentAlert.level === 'high'
          ? 'bg-[#FFFBEB]/50 border-[#FDE68A]'
          : 'bg-[#FBFBFD] border-[#E5E5EA]'
      }`}>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-3.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {getStatusBadge(currentAlert.level)}
              <span className="text-xs font-semibold text-[#86868B] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Week {currentAlert.weekNumber} ({currentAlert.startDate} to {currentAlert.endDate})
              </span>
            </div>

            {/* What to expect headline */}
            <div>
              <div className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider mb-1">
                What to Expect This Week:
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#1D1D1F] leading-snug">
                {currentAlert.reason}
              </h3>
            </div>

            {/* Deliverables Due in this week */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider mb-2">
                Assignments & Exams Scheduled:
              </div>

              {currentAlert.itemsDue.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {currentAlert.itemsDue.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white border border-[#E5E5EA] p-3 rounded-2xl text-xs space-y-1 shadow-2xs"
                    >
                      <div className="flex items-center justify-between font-bold text-[#1D1D1F]">
                        <span className="truncate pr-2">{item.courseCode}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-black/5 text-[#86868B] font-mono">
                          {item.date}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#1D1D1F] font-semibold truncate">{item.title}</div>
                      <div className="text-[10px] text-[#0071E3] font-bold">{item.weight}% of Final Grade</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white/80 border border-[#E5E5EA] p-3.5 rounded-2xl flex items-center gap-3 text-xs text-[#86868B]">
                  <div className="w-8 h-8 rounded-xl bg-[#059669]/10 text-[#059669] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#1D1D1F]">No Formal Submissions Due: </span>
                    <span>Use this time for regular lecture reviews, reading problem sets ahead of schedule, and steady course prep.</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stress Level & Hours Gauge */}
          <div className="bg-white border border-[#E5E5EA] p-4 sm:p-6 rounded-3xl flex flex-col items-center justify-center w-full lg:w-auto lg:min-w-[190px] shadow-xs space-y-2">
            <div className="text-xs font-bold text-[#86868B] uppercase tracking-wider">
              Stress Score
            </div>
            <div className={`text-3xl sm:text-4xl font-black tracking-tight ${
              currentAlert.stressScore >= 80 
                ? 'text-[#E11D48]' 
                : currentAlert.stressScore >= 50
                ? 'text-[#D97706]'
                : 'text-[#059669]'
            }`}>
              {currentAlert.stressScore}
              <span className="text-sm font-normal text-[#86868B]">/100</span>
            </div>

            <div className="w-full bg-[#E5E5EA] h-2.5 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ${
                  currentAlert.stressScore >= 80 
                ? 'bg-[#E11D48]' 
                : currentAlert.stressScore >= 50
                ? 'bg-[#D97706]'
                : 'bg-[#059669]'
                }`}
                style={{ width: `${currentAlert.stressScore}%` }}
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#86868B] font-semibold pt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>~{currentAlert.totalHours} hrs study load</span>
            </div>
          </div>
        </div>

        {/* AI Mitigation Advice Card */}
        <div className="mt-5 pt-4 border-t border-black/5 bg-white/70 p-3.5 sm:p-4.5 rounded-2xl border border-black/5 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4 text-[#0071E3]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#1D1D1F] mb-0.5">
              How to Avoid the Crunch (AI Advice for Week {currentAlert.weekNumber})
            </div>
            <p className="text-xs text-[#1D1D1F]/80 leading-relaxed font-normal">
              {currentAlert.mitigationAdvice}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
