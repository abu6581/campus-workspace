import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { isInstitutionalEmail, DOMAIN_MESSAGE } from "@/lib/emailRules";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // true until Firebase tells us whether someone is already signed in,
  // so a page refresh does not bounce a valid user to /login
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // a user may enter the private area only when the domain and verification both pass
  const canAccessWorkspace =
    !!user && user.emailVerified && isInstitutionalEmail(user.email);

  async function register(email, password) {
    if (!isInstitutionalEmail(email)) throw new Error(DOMAIN_MESSAGE);
    const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(result.user);
    // verification is required before entry, so end the session right away
    await signOut(auth);
  }

  async function login(email, password) {
    if (!isInstitutionalEmail(email)) throw new Error(DOMAIN_MESSAGE);
    const result = await signInWithEmailAndPassword(auth, email.trim(), password);
    await result.user.reload();
    const fresh = auth.currentUser;
    setUser(fresh && { ...fresh }); // new object so React re-renders
    return fresh;
  }

  async function resendVerification() {
    if (auth.currentUser) await sendEmailVerification(auth.currentUser);
  }

  function logout() {
    return signOut(auth);
  }

  const value = {
    user,
    loading,
    canAccessWorkspace,
    register,
    login,
    logout,
    resendVerification,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
