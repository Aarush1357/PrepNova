"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { auth, isFirebaseClientConfigured } from "@/firebase/client";
import { signIn, signUp } from "@/lib/actions/auth.action";

function friendlyError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already in use. Please sign in.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Google sign-in was cancelled.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google popup. Allow popups and try again.";
    case "auth/unauthorized-domain":
      return "This domain is not authorised for sign-in yet.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled yet.";
    default:
      return "Something went wrong. Please try again.";
  }
}

const inputClassName =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

export default function AuthForm({ type }: { type: FormType }) {
  const router = useRouter();
  const isSignUp = type === "sign-up";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!auth || submitting) return;
    setSubmitting(true);
    let createdUser: User | null = null;
    try {
      if (isSignUp) {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        createdUser = credential.user;
        if (name.trim()) await updateProfile(createdUser, { displayName: name.trim() });
        const result = await signUp({ idToken: await createdUser.getIdToken(), name: name.trim() });
        if (!result.success) throw new Error(result.message);
        toast.success("Account created. Welcome to PrepNova!");
      } else {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        const result = await signIn({ idToken: await credential.user.getIdToken() });
        if (!result.success) {
          await signOut(auth).catch(() => undefined);
          throw new Error(result.message);
        }
        toast.success("Welcome back!");
      }
      router.push("/home");
      router.refresh();
    } catch (error) {
      if (createdUser) await createdUser.delete().catch(() => undefined);
      toast.error(error instanceof Error && error.message && !("code" in error) ? error.message : friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    if (!auth || submitting) return;
    setSubmitting(true);
    try {
      const credential = await signInWithPopup(auth, new GoogleAuthProvider());
      const result = await signUp({
        idToken: await credential.user.getIdToken(),
        name: credential.user.displayName ?? "",
      });
      if (!result.success) {
        await signOut(auth).catch(() => undefined);
        throw new Error(result.message);
      }
      toast.success("Welcome to PrepNova!");
      router.push("/home");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error && error.message && !("code" in error) ? error.message : friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleForgotPassword() {
    if (!auth || submitting) return;
    if (!email.trim()) {
      toast.error("Enter your email above first, then tap Forgot password.");
      return;
    }
    setSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      toast.success("Password reset email sent. Check your inbox.");
    } catch (error) {
      toast.error(friendlyError(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-md">
      <h1 className="text-2xl font-bold text-card-foreground">
        {isSignUp ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {isSignUp
          ? "Sign up to save your interviews and feedback."
          : "Sign in to continue your interview prep."}
      </p>

      {!isFirebaseClientConfigured && (
        <p className="mt-4 rounded-md border border-yellow-500/40 bg-yellow-500/10 px-3 py-2 text-sm text-yellow-200">
          Account sign-in is being set up. You can still{" "}
          <Link href="/home" className="font-semibold underline">practice as a guest</Link>.
        </p>
      )}

      <Button type="button" disabled={submitting || !isFirebaseClientConfigured} onClick={handleGoogle} className="mt-6 w-full justify-center border border-border bg-background text-foreground hover:bg-muted">
        Continue with Google
      </Button>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />or use email<span className="h-px flex-1 bg-border" />
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isSignUp && (
          <label className="flex flex-col gap-1 text-sm">
            Name
            <input
              className={inputClassName}
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
        )}

        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            className={inputClassName}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Password
          <input
            className={inputClassName}
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            placeholder="Your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
        </label>

        {!isSignUp && (
          <button type="button" onClick={handleForgotPassword} disabled={submitting || !isFirebaseClientConfigured} className="self-end text-sm font-medium text-primary-200 disabled:opacity-50">
            Forgot password?
          </button>
        )}
        <Button type="submit" disabled={submitting || !isFirebaseClientConfigured} className="btn-primary w-full justify-center">
          {submitting
            ? "Please wait…"
            : isSignUp
              ? "Create account"
              : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isSignUp ? (
          <>
            Already have an account?{" "}
            <Link href="/sign-in" className="font-semibold text-primary-200">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New to PrepNova?{" "}
            <Link href="/sign-up" className="font-semibold text-primary-200">
              Create an account
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
