import React from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Flame, 
  BrainCircuit, 
  ShieldCheck, 
  BookOpen, 
  Zap,
  LogOut
} from 'lucide-react';
import type { UserProfile } from '../types';

interface LandingPageProps {
  currentUser?: UserProfile | null;
  onTryNow: () => void;
  onLoginClick: () => void;
  onGoToDashboard?: () => void;
  onSignOut?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ 
  currentUser, 
  onTryNow, 
  onLoginClick,
  onGoToDashboard,
  onSignOut
}) => {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] flex flex-col font-sans selection:bg-[#0071E3]/20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#E5E5EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0071E3] text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-base tracking-tight text-[#1D1D1F]">
                SyllabusSync
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] hidden sm:inline-block">
                AI Academic Agent
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onGoToDashboard}
                  className="px-4 py-2 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-full object-cover border border-white/20"
                  />
                  <span>Open Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {onSignOut && (
                  <button
                    type="button"
                    onClick={onSignOut}
                    title="Sign Out"
                    className="p-2 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#F5F5F7] text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onLoginClick}
                  className="text-xs font-semibold text-[#1D1D1F] hover:text-[#0071E3] px-3.5 py-2 rounded-xl transition-colors cursor-pointer flex items-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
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
                  <span>Log In</span>
                </button>

                <button
                  type="button"
                  onClick={onTryNow}
                  className="px-4 py-2 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <span>Try It Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0071E3]/10 border border-[#0071E3]/20 text-xs font-semibold text-[#0071E3] animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Built with Google Gemini 2.5 Flash for SLAY HACKS</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1D1D1F] leading-[1.12]">
          Turn Chaos Syllabi into an <br />
          <span className="bg-gradient-to-r from-[#0071E3] to-[#5E5CE6] bg-clip-text text-transparent">
            Unbeatable Semester.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#86868B] leading-relaxed font-normal">
          Ingest raw course syllabi in seconds. Predict multi-course workload collisions before they happen, and master tough concepts with a Socratic AI coach that refuses to give away cheap answers.
        </p>

        {/* Action Buttons */}
        {currentUser ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onGoToDashboard}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-bold flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full object-cover border border-white/20"
              />
              <span>Open My Dashboard ({currentUser.name})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onTryNow}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <span>Try It Now (Clean Slate)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onLoginClick}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] text-sm font-semibold flex items-center justify-center gap-2.5 shadow-2xs transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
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
              <span>Continue with Google</span>
            </button>
          </div>
        )}

        <p className="text-xs text-[#86868B] pt-1">
          ✓ No credit card required • Personified per-student private cloud storage • Instant live test
        </p>
      </section>

      {/* Feature Pillars Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E5EA] shadow-2xs space-y-3 hover:border-[#0071E3]/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5 text-[#0071E3]" />
            </div>
            <h3 className="text-sm font-bold text-[#1D1D1F]">
              AI Syllabus Ingestion
            </h3>
            <p className="text-xs text-[#86868B] leading-relaxed">
              Paste or upload any syllabus document. Gemini 2.5 Flash automatically extracts grading weights, professors, and deadlines in seconds.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E5EA] shadow-2xs space-y-3 hover:border-[#FF3B30]/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#FF3B30]/10 text-[#FF3B30] flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 text-[#FF3B30]" />
            </div>
            <h3 className="text-sm font-bold text-[#1D1D1F]">
              Academic Collision Radar
            </h3>
            <p className="text-xs text-[#86868B] leading-relaxed">
              Cross-analyzes all your course requirements to predict compound stress spikes (like 51 hours due in 48 hours) weeks before they happen.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E5EA] shadow-2xs space-y-3 hover:border-[#30D158]/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#30D158]/10 text-[#30D158] flex items-center justify-center font-bold">
              <Zap className="w-5 h-5 text-[#30D158]" />
            </div>
            <h3 className="text-sm font-bold text-[#1D1D1F]">
              Autonomous De-Confliction
            </h3>
            <p className="text-xs text-[#86868B] leading-relaxed">
              Instead of generic warnings, the AI provides actionable advice on which project milestones to complete early to defuse exam crunches.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E5EA] shadow-2xs space-y-3 hover:border-[#AF52DE]/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#AF52DE]/10 text-[#AF52DE] flex items-center justify-center font-bold">
              <BrainCircuit className="w-5 h-5 text-[#AF52DE]" />
            </div>
            <h3 className="text-sm font-bold text-[#1D1D1F]">
              Socratic "No-Answers" AI
            </h3>
            <p className="text-xs text-[#86868B] leading-relaxed">
              Never violates academic integrity. Pressure-tests your intuition on boundary conditions and failure modes so you truly understand the material.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Interactive Proof / Preview Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F2F2F7] pb-5">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#0071E3] bg-[#0071E3]/10 px-2.5 py-0.5 rounded-full">
                Interactive Preview
              </span>
              <h2 className="text-lg font-bold text-[#1D1D1F] mt-1.5">
                The Personal Academic Radar in Action
              </h2>
            </div>
            <button
              type="button"
              onClick={currentUser ? onGoToDashboard : onTryNow}
              className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{currentUser ? 'Open your personal dashboard' : 'Test with your own courses'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#FFF1F2] border border-[#FECDD3] p-4 rounded-xl space-y-2">
              <div className="text-[11px] font-bold text-[#E11D48] uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" />
                Deadlock Detected
              </div>
              <div className="text-2xl font-black text-[#E11D48]">94 / 100</div>
              <p className="text-[11px] text-[#86868B]">
                Week 14: 4 assignments + 1 exam due in 48h. Workload: 51 hours.
              </p>
            </div>

            <div className="bg-[#FBFBFD] border border-[#E5E5EA] p-4 rounded-xl space-y-2">
              <div className="text-[11px] font-bold text-[#0071E3] uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                AI De-Confliction
              </div>
              <p className="text-xs text-[#1D1D1F] leading-snug">
                "Shift Biology lab report to Sunday Nov 30. Reserve Friday exclusively for Math 240 review."
              </p>
            </div>

            <div className="bg-[#F5F3FF] border border-[#EDE9FE] p-4 rounded-xl space-y-2">
              <div className="text-[11px] font-bold text-[#7C3AED] uppercase tracking-wider flex items-center gap-1">
                <BrainCircuit className="w-3.5 h-3.5" />
                Socratic Drill
              </div>
              <p className="text-xs text-[#1D1D1F] italic leading-snug">
                "What happens to your distributed cluster when network latency exceeds the election timeout?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#E5E5EA] bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868B]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#1D1D1F]">SyllabusSync</span>
            <span>• Built for SLAY HACKS Hackathon (Dec 2026)</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onTryNow}
              className="text-[#0071E3] font-semibold hover:underline cursor-pointer"
            >
              Try Clean Slate Mode
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={currentUser ? onGoToDashboard : onLoginClick}
              className="text-[#1D1D1F] font-semibold hover:underline cursor-pointer"
            >
              {currentUser ? `Signed in as ${currentUser.name}` : 'Google Sign In'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
