import { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, 
  Calendar, 
  CheckSquare, 
  Bot, 
  BookOpen, 
  PlusCircle, 
  Flame, 
  CheckCircle2, 
  Clock, 
  GraduationCap, 
  ShieldAlert,
  LogOut,
  Sliders,
  Award,
  Trash2
} from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import confetti from 'canvas-confetti';
import type { Course, Assignment, UserProfile } from './types';
import { SAMPLE_COURSES, SAMPLE_ASSIGNMENTS } from './mockData';
import { calculateAllWeeks } from './scheduleEngine';
import { detectDuplicateCourse } from './courseDeduplication';
import { auth, signOutLive } from './firebase';
import { StressHeatmap } from './components/StressHeatmap';
import { AssignmentKanban } from './components/AssignmentKanban';
import { SocraticTutor } from './components/SocraticTutor';
import { SyllabusUploader } from './components/SyllabusUploader';
import { LandingPage } from './components/LandingPage';
import { GoogleAuthModal } from './components/GoogleAuthModal';
import { EditCourseModal } from './components/EditCourseModal';

type AppView = 'landing' | 'dashboard';
type TabType = 'radar' | 'kanban' | 'socratic' | 'courses';

// Helper to get initial courses & assignments with intelligent fallback
function getInitialWorkspace(userEmail?: string): { courses: Course[]; assignments: Assignment[] } {
  try {
    if (userEmail) {
      const userKey = `syllabussync_data_${userEmail}`;
      const saved = localStorage.getItem(userKey);
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.courses)) {
          return { courses: parsed.courses, assignments: parsed.assignments || [] };
        }
      }
    }
    const generalC = localStorage.getItem('syllabussync_courses');
    const generalA = localStorage.getItem('syllabussync_assignments');
    if (generalC !== null) {
      const parsedC = JSON.parse(generalC);
      if (Array.isArray(parsedC)) {
        return { courses: parsedC, assignments: generalA ? JSON.parse(generalA) : [] };
      }
    }
  } catch (e) {
    console.warn('Initial storage load warning:', e);
  }
  // Default populated courses so first-time visitors immediately see what their week looks like
  return { courses: SAMPLE_COURSES, assignments: SAMPLE_ASSIGNMENTS };
}

export function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem('syllabussync_current_user');
      return savedUser ? (JSON.parse(savedUser) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  // Direct initial route: if user is logged in, immediately land on dashboard
  const [view, setView] = useState<AppView>(() => {
    try {
      return localStorage.getItem('syllabussync_current_user') ? 'dashboard' : 'landing';
    } catch {
      return 'landing';
    }
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const ws = getInitialWorkspace(currentUser?.email);
    return ws.courses;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const ws = getInitialWorkspace(currentUser?.email);
    return ws.assignments;
  });

  const [selectedWeek, setSelectedWeek] = useState<number>(14);
  const [activeCourseId, setActiveCourseId] = useState<string>(() => {
    const ws = getInitialWorkspace(currentUser?.email);
    return ws.courses[0]?.id || '';
  });
  const [activeTab, setActiveTab] = useState<TabType>('radar');
  
  // Modals
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [courseToEdit, setCourseToEdit] = useState<Course | null>(null);
  const [pendingExtraction, setPendingExtraction] = useState<{ course: Course; assignments: Assignment[] } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compute all 16 semester weeks dynamically from actual enrolled courses & assignments
  const allWeeklyAlerts = useMemo(() => {
    return calculateAllWeeks(courses, assignments);
  }, [courses, assignments]);

  // Listen to Firebase Auth state changes & restore active user session
  useEffect(() => {
    // Firebase live state listener
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const profile: UserProfile = {
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
          email: fbUser.email || 'student@university.edu',
          avatarUrl: fbUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fbUser.displayName || 'Student')}`,
          university: 'Google Verified Student'
        };
        setCurrentUser(profile);
        localStorage.setItem('syllabussync_current_user', JSON.stringify(profile));
        loadUserData(profile.email);
        setView('dashboard');
      } else {
        // If Firebase reports signed out, check if a demo student was selected
        const savedUserStr = localStorage.getItem('syllabussync_current_user');
        if (savedUserStr) {
          try {
            const savedUser = JSON.parse(savedUserStr) as UserProfile;
            if (savedUser.id?.startsWith('demo-')) {
              setCurrentUser(savedUser);
              loadUserData(savedUser.email);
              setView('dashboard');
              return;
            }
          } catch {
            // ignore
          }
        }
        // If signed out and no demo session, remain on landing page
        setCurrentUser(null);
        setView('landing');
      }
    });

    return () => unsubscribe();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Load personalized user data from localStorage with auto-migration and fallback
  const loadUserData = (email: string) => {
    const dataKey = `syllabussync_data_${email}`;
    const saved = localStorage.getItem(dataKey);
    if (saved !== null) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.courses)) {
          setCourses(parsed.courses);
          setAssignments(parsed.assignments || []);
          setActiveCourseId(parsed.courses[0]?.id || '');
          return;
        }
      } catch (e) {
        console.error('Failed to parse user data:', e);
      }
    }

    // If courses already exist in current session, migrate them to this user!
    if (courses.length > 0) {
      saveUserData(email, courses, assignments);
      return;
    }

    // Check general storage for uploaded courses from earlier sessions
    const generalC = localStorage.getItem('syllabussync_courses');
    const generalA = localStorage.getItem('syllabussync_assignments');
    if (generalC !== null) {
      try {
        const parsedC = JSON.parse(generalC);
        if (Array.isArray(parsedC)) {
          const parsedA = generalA ? JSON.parse(generalA) : [];
          setCourses(parsedC);
          setAssignments(parsedA);
          setActiveCourseId(parsedC[0]?.id || '');
          saveUserData(email, parsedC, parsedA);
          return;
        }
      } catch (e) {
        console.error('Failed to migrate general courses:', e);
      }
    }

    // Default for brand new accounts with no prior data
    setCourses(SAMPLE_COURSES);
    setAssignments(SAMPLE_ASSIGNMENTS);
    setActiveCourseId(SAMPLE_COURSES[0].id);
    saveUserData(email, SAMPLE_COURSES, SAMPLE_ASSIGNMENTS);
  };

  // Persist current personalized state to localStorage
  const saveUserData = (email: string, c: Course[], a: Assignment[]) => {
    const dataKey = `syllabussync_data_${email}`;
    localStorage.setItem(dataKey, JSON.stringify({ courses: c, assignments: a }));
    // Also update general storage
    localStorage.setItem('syllabussync_courses', JSON.stringify(c));
    localStorage.setItem('syllabussync_assignments', JSON.stringify(a));
  };

  // "Try It Now" Flow: Clean slate with zero existing data
  const handleTryNow = () => {
    setCurrentUser(null);
    setCourses([]);
    setAssignments([]);
    setActiveCourseId('');
    setView('dashboard');
    showToast('Started in Clean Slate mode! Upload your syllabus to begin.');
  };

  // "Log In" Flow: Open Google Auth
  const handleLoginClick = () => {
    setIsAuthModalOpen(true);
  };

  // Google Login Success Handler
  const handleGoogleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('syllabussync_current_user', JSON.stringify(user));
    setIsAuthModalOpen(false);

    // If this was triggered while saving a newly extracted syllabus
    if (pendingExtraction) {
      const newCourse = pendingExtraction.course;
      const newAssignments = pendingExtraction.assignments;
      
      const updatedCourses = [newCourse, ...courses];
      const updatedAssignments = [...newAssignments, ...assignments];

      setCourses(updatedCourses);
      setAssignments(updatedAssignments);
      setActiveCourseId(newCourse.id);
      saveUserData(user.email, updatedCourses, updatedAssignments);
      setPendingExtraction(null);

      showToast(`Welcome ${user.name}! Saved ${newCourse.code} to your personal account.`);
    } else {
      loadUserData(user.email);
      showToast(`Welcome back, ${user.name}! Here is what your semester week looks like.`);
    }

    // REROUTE DIRECTLY TO DASHBOARD
    setView('dashboard');
  };

  // Complete Sign Out Handler: Terminate Firebase session + local session
  const handleSignOut = async () => {
    localStorage.removeItem('syllabussync_current_user');
    setCurrentUser(null);
    setCourses([]);
    setAssignments([]);
    setView('landing');
    try {
      await signOutLive();
    } catch (e) {
      console.warn('Firebase sign out error:', e);
    }
    showToast('Signed out successfully.');
  };

  // Assignment checkbox toggle
  const handleToggleComplete = (id: string) => {
    const updated = assignments.map((item) => {
      if (item.id === id) {
        const nextStatus = !item.completed;
        if (nextStatus) {
          confetti({
            particleCount: 50,
            spread: 70,
            origin: { y: 0.8 },
            colors: ['#0071E3', '#30D158', '#FF9500']
          });
          showToast(`Completed: "${item.title}"`);
        }
        return { ...item, completed: nextStatus };
      }
      return item;
    });

    setAssignments(updated);
    if (currentUser) {
      saveUserData(currentUser.email, courses, updated);
    }
  };

  // Course update handler (Student editable parameters)
  const handleSaveCourse = (updatedCourse: Course) => {
    const updated = courses.map((c) => (c.id === updatedCourse.id ? updatedCourse : c));
    setCourses(updated);
    if (currentUser) {
      saveUserData(currentUser.email, updated, assignments);
    }
    showToast(`Saved personal goals for ${updatedCourse.code}!`);
  };

  // Course delete handler
  const handleDeleteCourse = (courseId: string) => {
    const courseToDelete = courses.find((c) => c.id === courseId);
    const updatedCourses = courses.filter((c) => c.id !== courseId);
    const updatedAssignments = assignments.filter((a) => a.courseId !== courseId);

    setCourses(updatedCourses);
    setAssignments(updatedAssignments);
    if (activeCourseId === courseId) {
      setActiveCourseId(updatedCourses[0]?.id || '');
    }
    if (currentUser) {
      saveUserData(currentUser.email, updatedCourses, updatedAssignments);
    }
    showToast(`Removed ${courseToDelete?.code || 'course'} and its assignments.`);
  };

  // Callback when syllabus is parsed and user clicks "Add Course to Schedule"
  const handleSyllabusParsed = (
    newCourse: Course, 
    newAssignments: Assignment[], 
    overwriteExistingId?: string
  ) => {
    // If user is not logged in, prompt Google Sign In for a personalized experience!
    if (!currentUser) {
      if (!overwriteExistingId) {
        const dupCheck = detectDuplicateCourse(newCourse, newAssignments, courses, assignments);
        if (dupCheck.isDuplicate) {
          showToast(`⚠️ Duplicate prevented: ${dupCheck.reason}`);
          return;
        }
      }
      setPendingExtraction({ course: newCourse, assignments: newAssignments });
      setIsUploaderOpen(false);
      setIsAuthModalOpen(true);
      return;
    }

    // Overwrite existing duplicate course
    if (overwriteExistingId) {
      const updatedCourses = courses.map(c => 
        c.id === overwriteExistingId ? { ...newCourse, id: overwriteExistingId } : c
      );
      const updatedAssignments = [
        ...assignments.filter(a => a.courseId !== overwriteExistingId),
        ...newAssignments.map(a => ({ ...a, courseId: overwriteExistingId }))
      ];

      setCourses(updatedCourses);
      setAssignments(updatedAssignments);
      saveUserData(currentUser.email, updatedCourses, updatedAssignments);
      setIsUploaderOpen(false);
      showToast(`Updated schedule for ${newCourse.code}!`);
      setActiveTab('radar');
      return;
    }

    // Duplicate detection check
    const dupCheck = detectDuplicateCourse(newCourse, newAssignments, courses, assignments);
    if (dupCheck.isDuplicate) {
      showToast(`⚠️ Duplicate prevented: ${dupCheck.reason}`);
      return;
    }

    // Add unique new course to personalized schedule
    const updatedCourses = [newCourse, ...courses];
    const updatedAssignments = [...newAssignments, ...assignments];

    setCourses(updatedCourses);
    setAssignments(updatedAssignments);
    setActiveCourseId(newCourse.id);
    saveUserData(currentUser.email, updatedCourses, updatedAssignments);
    setIsUploaderOpen(false);

    showToast(`Added ${newCourse.code} to your personal schedule!`);
    setActiveTab('radar');
  };

  // Helper to load sample courses for testing
  const handleLoadSampleData = () => {
    setCourses(SAMPLE_COURSES);
    setAssignments(SAMPLE_ASSIGNMENTS);
    setActiveCourseId(SAMPLE_COURSES[0].id);
    if (currentUser) {
      saveUserData(currentUser.email, SAMPLE_COURSES, SAMPLE_ASSIGNMENTS);
    }
    showToast('Loaded sample courses (CS, Math, AI, Biology) across the semester!');
  };

  // Metrics
  const completedCount = assignments.filter((a) => a.completed).length;
  const totalLoadHours = assignments.reduce((acc, curr) => acc + curr.estimatedHours, 0);
  const severeWeeksCount = allWeeklyAlerts.filter(a => a.level === 'severe').length;

  // If on Landing Page and NOT logged in, render landing view
  if (view === 'landing' && !currentUser) {
    return (
      <>
        <LandingPage 
          currentUser={currentUser}
          onTryNow={handleTryNow} 
          onLoginClick={handleLoginClick}
          onGoToDashboard={() => setView('dashboard')}
          onSignOut={handleSignOut}
        />
        <GoogleAuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={handleGoogleAuthSuccess}
        />
      </>
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] flex flex-col font-sans selection:bg-[#0071E3]/20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1D1D1F] text-white px-4.5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 animate-fade-in text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Navigation back to Landing */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                if (!currentUser) setView('landing');
              }}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0071E3] text-white flex items-center justify-center shadow-xs shrink-0">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-bold text-sm sm:text-base tracking-tight text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                    SyllabusSync
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                    Personal Planner
                  </span>
                </div>
                <p className="text-[11px] text-[#86868B] hidden sm:block">
                  AI Course Schedules • Workload Stress Radar • AI Study Coach
                </p>
              </div>
            </button>
          </div>

          {/* User Account & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentUser ? (
              <div className="flex items-center gap-1.5 sm:gap-2.5 bg-[#F5F5F7] p-1 sm:p-1.5 sm:pr-3 rounded-full border border-[#E5E5EA]">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-[#E5E5EA]"
                />
                <div className="text-left hidden md:block">
                  <div className="text-xs font-bold text-[#1D1D1F] leading-tight">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-[#86868B] leading-tight">
                    {currentUser.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  title="Sign Out"
                  className="p-1 hover:bg-black/5 rounded-full text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer shadow-2xs"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span className="hidden sm:inline">Save with Google</span>
                <span className="sm:hidden">Sign In</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsUploaderOpen(true)}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Add Course</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {/* Simplified English Navigation Tabs - Always visible */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-1 border-t border-[#E5E5EA]/50 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('radar')}
            className={`flex items-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'radar'
                ? 'border-[#0071E3] text-[#0071E3]'
                : 'border-transparent text-[#86868B] hover:text-[#1D1D1F]'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span className="hidden sm:inline">Weekly Schedule & Stress</span>
            <span className="sm:hidden">Weekly Radar</span>
            {severeWeeksCount > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#FF3B30] text-white">
                {severeWeeksCount} Peak
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('kanban')}
            className={`flex items-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'kanban'
                ? 'border-[#0071E3] text-[#0071E3]'
                : 'border-transparent text-[#86868B] hover:text-[#1D1D1F]'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Assignments & Deadlines</span>
            <span className="sm:hidden">Deadlines</span>
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-black/5 text-[#86868B]">
              {completedCount}/{assignments.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('socratic')}
            className={`flex items-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'socratic'
                ? 'border-[#0071E3] text-[#0071E3]'
                : 'border-transparent text-[#86868B] hover:text-[#1D1D1F]'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">AI Study Coach</span>
            <span className="sm:hidden">AI Coach</span>
            <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded-full bg-[#AF52DE]/10 text-[#AF52DE]">
              Practice
            </span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'courses'
                ? 'border-[#0071E3] text-[#0071E3]'
                : 'border-transparent text-[#86868B] hover:text-[#1D1D1F]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">My Courses ({courses.length})</span>
            <span className="sm:hidden">Courses ({courses.length})</span>
          </button>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex-1 w-full space-y-4 sm:space-y-6">
        {/* Clean Slate Onboarding State when user has NO courses */}
        {courses.length === 0 && (
          <div className="bg-[#0071E3]/5 border border-[#0071E3]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0071E3] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-[#1D1D1F]">
                  Clean Slate Workspace
                </div>
                <div className="text-[11px] text-[#86868B]">
                  No courses enrolled yet. Upload a course syllabus or load sample courses to visualize your semester.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsUploaderOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                + Add Course
              </button>
              <button
                type="button"
                onClick={handleLoadSampleData}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] text-xs font-bold transition-colors cursor-pointer"
              >
                Load Sample Courses
              </button>
            </div>
          </div>
        )}

        {/* Semester Snapshot Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E5EA] shadow-2xs">
            <div className="flex items-center justify-between text-[#86868B] mb-1">
              <span className="text-[11px] sm:text-xs font-semibold">Courses Added</span>
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#1D1D1F]">{courses.length}</div>
            <p className="text-[10px] sm:text-[11px] text-[#86868B] mt-0.5 font-medium">
              {courses.reduce((acc, c) => acc + c.creditHours, 0)} Total Credits
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E5EA] shadow-2xs">
            <div className="flex items-center justify-between text-[#86868B] mb-1">
              <span className="text-[11px] sm:text-xs font-semibold">Assignments Due</span>
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#1D1D1F]">{assignments.length}</div>
            <p className="text-[10px] sm:text-[11px] text-[#30D158] font-bold mt-0.5 truncate">
              {completedCount} Completed ({Math.round((completedCount / (assignments.length || 1)) * 100)}%)
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E5EA] shadow-2xs">
            <div className="flex items-center justify-between text-[#86868B] mb-1">
              <span className="text-[11px] sm:text-xs font-semibold">Peak Crunch Weeks</span>
              <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF3B30]" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#FF3B30]">{severeWeeksCount}</div>
            <p className="text-[10px] sm:text-[11px] text-[#86868B] mt-0.5 font-medium">
              Week {allWeeklyAlerts.find(a => a.level === 'severe')?.weekNumber || 14} Peak
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E5EA] shadow-2xs">
            <div className="flex items-center justify-between text-[#86868B] mb-1">
              <span className="text-[11px] sm:text-xs font-semibold">Total Study Hours</span>
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#1D1D1F]">{totalLoadHours}h</div>
            <p className="text-[10px] sm:text-[11px] text-[#86868B] mt-0.5 font-medium">
              ~{Math.round(totalLoadHours / 16)}h / study week
            </p>
          </div>
        </section>

        {/* Tab 1: Stress Radar (Dynamic 16 Weeks) */}
        {activeTab === 'radar' && (
          <div className="space-y-6">
            <StressHeatmap
              alerts={allWeeklyAlerts}
              selectedWeek={selectedWeek}
              onSelectWeek={(wk) => setSelectedWeek(wk)}
            />
          </div>
        )}

        {/* Tab 2: Assignments Kanban */}
        {activeTab === 'kanban' && (
          <div className="space-y-6">
            <AssignmentKanban
              assignments={assignments}
              onToggleComplete={handleToggleComplete}
            />
          </div>
        )}

        {/* Tab 3: AI Study Coach */}
        {activeTab === 'socratic' && (
          <div className="space-y-6">
            <SocraticTutor
              courses={courses}
              activeCourseId={activeCourseId}
              onSelectCourse={(id) => setActiveCourseId(id)}
            />
          </div>
        )}

        {/* Tab 4: Courses Registry with Edit & Personalization */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-xs p-4 sm:p-7 space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <h3 className="text-base font-bold text-[#1D1D1F]">
                  My Course Syllabi & Goals
                </h3>
                <p className="text-xs text-[#86868B]">
                  Official syllabus schedules (locked) and your personal student targets & notes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUploaderOpen(true)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Another Course</span>
              </button>
            </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.map((course) => {
                    const courseAssignments = assignments.filter((a) => a.courseId === course.id);
                    return (
                      <div
                        key={course.id}
                        className="p-5 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] space-y-4 hover:border-[#0071E3]/40 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2.5">
                              <span
                                className="w-3.5 h-3.5 rounded-full shrink-0"
                                style={{ backgroundColor: course.color }}
                              />
                              <div>
                                <h4 className="text-sm font-bold text-[#1D1D1F]">
                                  {course.code}: {course.name}
                                </h4>
                                <p className="text-xs text-[#86868B] font-medium">{course.professor}</p>
                              </div>
                            </div>
                            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-white border border-[#E5E5EA] font-semibold text-[#1D1D1F]">
                              {course.creditHours} Credits
                            </span>
                          </div>

                          <p className="text-xs text-[#1D1D1F]/80 leading-relaxed">
                            {course.syllabusSummary}
                          </p>

                          {/* Student Customization Badges */}
                          <div className="flex items-center gap-2 flex-wrap pt-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#0071E3]/10 text-[#0071E3] flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              Target: {course.targetGrade || 'A'}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#30D158]/10 text-[#30D158] flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Buffer: {course.targetBufferDays || 2}d early
                            </span>
                            {course.personalPriority && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#5E5CE6]/10 text-[#5E5CE6] capitalize">
                                {course.personalPriority} Priority
                              </span>
                            )}
                          </div>

                          {course.personalNotes && (
                            <p className="text-[11px] text-[#86868B] italic bg-white p-2.5 rounded-xl border border-[#E5E5EA]">
                              "{course.personalNotes}"
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-xs">
                          <span className="text-[#86868B]">
                            {courseAssignments.length} Assignments & Exams
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteCourse(course.id)}
                              title={`Delete ${course.code}`}
                              className="p-1.5 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#FFF1F2] hover:border-[#FECDD3] text-[#86868B] hover:text-[#E11D48] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setCourseToEdit(course)}
                              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                            >
                              <Sliders className="w-3.5 h-3.5 text-[#0071E3]" />
                              <span>Edit Goals</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
      </main>

      {/* Course Edit Modal */}
      <EditCourseModal
        course={courseToEdit}
        isOpen={!!courseToEdit}
        onClose={() => setCourseToEdit(null)}
        onSave={handleSaveCourse}
        onDelete={handleDeleteCourse}
      />

      {/* Syllabus Uploader Modal Backdrop */}
      {isUploaderOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8">
            <SyllabusUploader
              existingCourses={courses}
              existingAssignments={assignments}
              onSyllabusParsed={handleSyllabusParsed}
              onClose={() => setIsUploaderOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleGoogleAuthSuccess}
        pendingCourseTitle={pendingExtraction?.course.code}
      />

      {/* Footer */}
      <footer className="border-t border-[#E5E5EA] bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868B]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1D1D1F]">SyllabusSync</span>
            <span>• Built for SLAY HACKS AI Hackathon (Dec 2026)</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setView('landing')}
              className="hover:text-[#1D1D1F] font-semibold cursor-pointer"
            >
              Back to Home
            </button>
            <span>•</span>
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
              Powered by Google Gemini 2.5 Flash
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
