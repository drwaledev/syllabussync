export interface Assignment {
  id: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  courseColor: string;
  title: string; // Professor's official title (Fixed)
  type: 'exam' | 'project' | 'paper' | 'quiz' | 'homework' | 'lab'; // Fixed
  dueDate: string; // Professor's official deadline YYYY-MM-DD (Fixed)
  dueTime: string; // Fixed
  weightPercentage: number; // Fixed
  estimatedHours: number; // Baseline load
  difficulty: 'low' | 'medium' | 'high' | 'critical';
  completed: boolean;
  notes: string;
  rubricCriteria: string[];
  // Student Controllable Fields:
  personalTargetDate?: string; // Student's personal early completion goal
  personalEstimatedHours?: number; // Student's personal planned hours
  personalStrategy?: string; // Student's own preparation notes
}

export interface Course {
  id: string;
  code: string; // Professor's official code (Fixed)
  name: string; // Professor's official name (Fixed)
  professor: string; // Fixed
  email: string; // Fixed
  officeHours: string; // Fixed
  creditHours: number; // Fixed
  syllabusSummary: string; // Fixed
  gradingBreakdown: { item: string; weight: number }[]; // Fixed
  keyTopics: string[]; // Fixed
  // Student Controllable Fields:
  color: string; // Student's personal folder/tag color
  targetGrade?: string; // e.g. "A", "A-", "Pass"
  personalPriority?: 'high' | 'medium' | 'normal'; // e.g. "Major Core Requirement"
  personalNotes?: string; // Student's private study strategy
  targetBufferDays?: number; // e.g. "Finish deliverables 2 days early"
}

export interface StudyPlan {
  id: string;
  assignmentId: string;
  courseCode: string;
  title: string;
  date: string;
  durationMinutes: number;
  objective: string;
  completed: boolean;
  priority: 'urgent' | 'high' | 'normal';
}

export interface SocraticMessage {
  id: string;
  sender: 'user' | 'tutor';
  timestamp: string;
  content: string;
  suggestedPrompt?: string;
  confidenceScore?: number;
}

export interface StressCollisionAlert {
  weekNumber: number;
  startDate: string;
  endDate: string;
  stressScore: number; // 0 to 100
  level: 'normal' | 'moderate' | 'high' | 'severe';
  reason: string;
  totalHours: number;
  itemsDue: { title: string; courseCode: string; weight: number; date: string; type: string }[];
  mitigationAdvice: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  university?: string;
}

export interface UserWorkspaceData {
  courses: Course[];
  assignments: Assignment[];
}
