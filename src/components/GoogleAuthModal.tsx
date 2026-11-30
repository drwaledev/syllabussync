import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import type { UserProfile } from '../types';
import { signInWithGoogleLive } from '../firebase';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
  pendingCourseTitle?: string;
}

const DEMO_STUDENTS: UserProfile[] = [
  {
    id: 'demo-usr-1',
    name: 'Alex Johnson',
    email: 'alex.j@student.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    university: 'Stanford University'
  },
  {
    id: 'demo-usr-2',
    name: 'David Kim',
    email: 'd.kim@student.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    university: 'MIT'
  }
];

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  pendingCourseTitle
}) => {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Real Google Sign In via Firebase Popup
  const handleRealGoogleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMsg(null);
    try {
      const user = await signInWithGoogleLive();
      setIsSigningIn(false);
      onSuccess(user);
    } catch (err: unknown) {
      console.warn('Google sign in error:', err);
      setIsSigningIn(false);
      const msg = err instanceof Error ? err.message : 'Sign in cancelled or failed.';
      // If popup closed by user
      if (msg.includes('popup-closed-by-user')) {
        setErrorMsg('Sign-in popup was closed before completing. Please try again.');
      } else {
        setErrorMsg('Google sign-in popup encountered an issue. You can try again or use the demo account below.');
      }
    }
  };

  const handleSelectDemoAccount = (student: UserProfile) => {
    setIsSigningIn(true);
    setTimeout(() => {
      setIsSigningIn(false);
      onSuccess(student);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-2xl max-w-md w-full overflow-hidden p-6 sm:p-7 space-y-6 animate-scale-in">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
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
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1D1D1F]">
                Sign in with Google
              </h3>
              <p className="text-xs text-[#86868B]">
                Powered by Firebase Authentication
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

        {/* Pending course alert if triggered from uploader */}
        {pendingCourseTitle && (
          <div className="p-3.5 bg-[#0071E3]/5 border border-[#0071E3]/20 rounded-2xl text-xs text-[#0071E3] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0071E3]" />
            <span>
              Sign in to save <strong>{pendingCourseTitle}</strong> to your personal account.
            </span>
          </div>
        )}

        {/* PRIMARY ACTION: Real Live Google Popup */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleRealGoogleSignIn}
            disabled={isSigningIn}
            className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] text-xs font-bold flex items-center justify-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer group disabled:opacity-50"
          >
            {isSigningIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#0071E3]" />
                <span>Connecting to Google...</span>
              </>
            ) : (
              <>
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
                <span>Continue with your Google Account</span>
              </>
            )}
          </button>

          {errorMsg && (
            <div className="p-3 bg-[#FF3B30]/5 border border-[#FF3B30]/20 rounded-xl text-xs text-[#FF3B30] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Alternative: 1-Click Demo Profiles for Judges */}
        <div className="space-y-2 pt-2 border-t border-[#F2F2F7]">
          <div className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block">
            Or test with a sample student account:
          </div>
          <div className="space-y-1.5">
            {DEMO_STUDENTS.map((student) => (
              <button
                key={student.id}
                type="button"
                onClick={() => handleSelectDemoAccount(student)}
                disabled={isSigningIn}
                className="w-full p-2.5 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] hover:bg-white hover:border-[#0071E3] transition-all flex items-center gap-3 text-left cursor-pointer group"
              >
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  className="w-8 h-8 rounded-full object-cover border border-[#E5E5EA]"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate">
                    {student.name}
                  </div>
                  <div className="text-[11px] text-[#86868B] truncate">
                    {student.email} • {student.university}
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#0071E3] opacity-0 group-hover:opacity-100 transition-opacity">
                  Use
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[#F2F2F7] flex items-center justify-between text-[11px] text-[#86868B]">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#30D158]" />
            Official Google OAuth
          </span>
          <span>Each user gets an isolated schedule</span>
        </div>
      </div>
    </div>
  );
};
