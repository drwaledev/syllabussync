import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as fbSignOut, type Auth, type UserCredential } from 'firebase/auth';
import type { UserProfile } from './types';

export const LIVE_FIREBASE_CONFIG = {
  apiKey: "AIzaSyB1GRtSpYl2WztO5FUTY0aGQTBe7Nvkxbo",
  authDomain: "syllabussync-app-3d7aa.firebaseapp.com",
  projectId: "syllabussync-app-3d7aa",
  storageBucket: "syllabussync-app-3d7aa.firebasestorage.app",
  messagingSenderId: "1008615368723",
  appId: "1:1008615368723:web:70219d5bcb22ce7bf2f7e6"
};

let firebaseApp: FirebaseApp;
if (getApps().length > 0) {
  firebaseApp = getApp();
} else {
  firebaseApp = initializeApp(LIVE_FIREBASE_CONFIG);
}

export const auth: Auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Live Google OAuth popup with Firebase
export async function signInWithGoogleLive(): Promise<UserProfile> {
  const result: UserCredential = await signInWithPopup(auth, googleProvider);
  const u = result.user;

  return {
    id: u.uid,
    name: u.displayName || u.email?.split('@')[0] || 'Student',
    email: u.email || 'student@university.edu',
    avatarUrl: u.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(u.displayName || 'Student')}`,
    university: 'Google Verified Student'
  };
}

export async function signOutLive(): Promise<void> {
  await fbSignOut(auth);
}
