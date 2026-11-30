import type { Course, Assignment, StressCollisionAlert } from './types';

// Academic Semester Week helper (modeling 16 weeks of the semester)
export function calculateAllWeeks(
  courses: Course[],
  assignments: Assignment[]
): StressCollisionAlert[] {
  // Semester starts roughly early September
  const SEMESTER_START = new Date('2026-09-01T00:00:00');

  const weeks: StressCollisionAlert[] = [];

  for (let w = 1; w <= 16; w++) {
    const weekStart = new Date(SEMESTER_START.getTime() + (w - 1) * 7 * 24 * 60 * 60 * 1000);
    const weekEnd = new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000);

    const startStr = weekStart.toISOString().split('T')[0];
    const endStr = weekEnd.toISOString().split('T')[0];

    // Find assignments matching this week based on dueDate or mapped week
    const matching = assignments.filter((a) => {
      if (!a.dueDate) return false;
      const due = new Date(a.dueDate + 'T23:59:59');
      // If due date lands within week window
      if (due >= weekStart && due <= weekEnd) return true;
      // Fallback: If date string has week notation or matches week index
      if (a.dueDate.toLowerCase().includes(`week ${w}`) || a.dueDate.toLowerCase().includes(`wk ${w}`)) return true;
      return false;
    });

    // Also support fallback distribution for courses if no exact date match
    const itemsDue = matching.map((m) => ({
      title: m.title,
      courseCode: m.courseCode,
      weight: m.weightPercentage,
      date: m.dueDate,
      type: m.type
    }));

    const totalHours = matching.reduce(
      (sum, m) => sum + (m.personalEstimatedHours || m.estimatedHours || 10),
      0
    );
    const totalWeight = matching.reduce((sum, m) => sum + m.weightPercentage, 0);
    const examCount = matching.filter((m) => m.type === 'exam').length;
    const projectCount = matching.filter((m) => m.type === 'project').length;

    let stressScore = 15;
    let level: 'normal' | 'moderate' | 'high' | 'severe' = 'normal';
    let reason = '';
    let mitigationAdvice = '';

    if (courses.length === 0) {
      stressScore = 0;
      level = 'normal';
      reason = 'No courses enrolled yet. Upload a syllabus or load courses to see weekly assignments and workload forecasts.';
      mitigationAdvice = 'Add your course syllabi using the "+ Add Course" button to view your personalized study timeline.';
    } else if (matching.length === 0) {
      stressScore = 15;
      level = 'normal';
      reason = `Balanced Study Week: No major exams or projects due. Expected workload: ~${courses.length * 2} hours of routine reading and lecture review.`;
      mitigationAdvice = `Use this quiet window to read ahead for ${courses[0].code} and outline upcoming project requirements before peak weeks.`;
    } else if (matching.length === 1) {
      stressScore = examCount > 0 ? 55 : 35;
      level = examCount > 0 ? 'moderate' : 'normal';
      reason = `Single Focus Week: 1 deliverable due (${matching[0].courseCode}: ${matching[0].title}). Total estimated workload: ~${totalHours} hours.`;
      mitigationAdvice = `Steady progress week. Aim to complete your draft 2 days before the professor's deadline to leave room for review.`;
    } else if (matching.length === 2) {
      stressScore = (examCount > 0 || projectCount > 0) ? 68 : 50;
      level = 'moderate';
      reason = `Active Week: 2 deliverables due across ${matching.map(m => m.courseCode).join(' & ')}. Combined load: ~${totalHours} hours.`;
      mitigationAdvice = `Spread your work: tackle the higher-weight assignment (${matching[0].courseCode}) earlier in the week to avoid Thursday night cramming.`;
    } else {
      // 3 or more deliverables colliding
      stressScore = Math.min(96, 75 + matching.length * 6 + examCount * 8);
      level = stressScore >= 80 ? 'severe' : 'high';
      reason = `Critical Workload Collision! ${matching.length} major deliverables due within the same week. Total estimated workload: ${totalHours} hours (${totalWeight}% of total semester grade).`;
      mitigationAdvice = `AI De-Confliction: Shift early prep for ${matching[0].courseCode} to the previous weekend. Stagger your target completion dates to break the simultaneous crunch.`;
    }

    weeks.push({
      weekNumber: w,
      startDate: startStr,
      endDate: endStr,
      stressScore,
      level,
      totalHours: totalHours || (courses.length * 2),
      reason,
      itemsDue,
      mitigationAdvice
    });
  }

  return weeks;
}
