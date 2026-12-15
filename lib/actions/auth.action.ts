"use server";

import { cookies } from "next/headers";

import { getAdminAuth, getAdminDb } from "@/firebase/admin";

// Session duration (1 week)
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

const NOT_CONFIGURED_MESSAGE =
  "Authentication is not configured yet. Add the Firebase environment variables (see .env.example) and restart the server.";

async function setSessionCookie(idToken: string): Promise<boolean> {
  const auth = getAdminAuth();
  if (!auth) return false;

  const sessionCookie = await auth.createSessionCookie(idToken, {
    expiresIn: SESSION_DURATION_SECONDS * 1000,
  });

  const cookieStore = await cookies();
  cookieStore.set("session", sessionCookie, {
    maxAge: SESSION_DURATION_SECONDS,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    sameSite: "lax",
  });

  return true;
}

/**
 * Create the user's profile document after Firebase Auth sign-up on the
 * client, then start a session. The ID token is verified server-side,
 * so the uid/email always come from Firebase, not from the client.
 */
export async function signUp(params: SignUpParams) {
  const { idToken, name } = params;
  const auth = getAdminAuth();
  const db = getAdminDb();

  if (!auth || !db) {
    return { success: false, message: NOT_CONFIGURED_MESSAGE };
  }

  try {
    const decoded = await auth.verifyIdToken(idToken);
    const userRef = db.collection("users").doc(decoded.uid);
    const existing = await userRef.get();

    if (!existing.exists) {
      await userRef.set({
        name: name.trim() || decoded.name || "",
        email: decoded.email ?? "",
        createdAt: new Date().toISOString(),
      });
    }

    await setSessionCookie(idToken);

    return { success: true, message: "Account created successfully." };
  } catch (error) {
    console.error("Error creating user profile:", error);
    return {
      success: false,
      message: "Failed to create account. Please try again.",
    };
  }
}

export async function signIn(params: SignInParams) {
  const { idToken } = params;
  const auth = getAdminAuth();
  const db = getAdminDb();

  if (!auth || !db) {
    return { success: false, message: NOT_CONFIGURED_MESSAGE };
  }

  try {
    const decoded = await auth.verifyIdToken(idToken);

    // Make sure a profile document exists (e.g. account created before
    // profiles were stored), so getCurrentUser can return a name.
    const userRef = db.collection("users").doc(decoded.uid);
    const existing = await userRef.get();
    if (!existing.exists) {
      await userRef.set({
        name: decoded.name ?? "",
        email: decoded.email ?? "",
        createdAt: new Date().toISOString(),
      });
    }

    await setSessionCookie(idToken);

    return { success: true, message: "Signed in successfully." };
  } catch (error) {
    console.error("Error signing in:", error);
    return {
      success: false,
      message: "Failed to sign in. Please try again.",
    };
  }
}

export async function signOut() {
  const auth = getAdminAuth();
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (auth && sessionCookie) {
    try {
      const decoded = await auth.verifySessionCookie(sessionCookie);
      await auth.revokeRefreshTokens(decoded.uid);
    } catch {
      // Session already invalid; clearing the cookie is enough.
    }
  }

  cookieStore.delete("session");
}

export async function getCurrentUser(): Promise<User | null> {
  const auth = getAdminAuth();
  const db = getAdminDb();
  if (!auth || !db) return null;

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  if (!sessionCookie) return null;

  try {
    const decoded = await auth.verifySessionCookie(sessionCookie, true);
    const userRecord = await db.collection("users").doc(decoded.uid).get();
    const profile = userRecord.exists ? userRecord.data() : undefined;

    return {
      id: decoded.uid,
      name: (profile?.name as string) || decoded.name || "",
      email: (profile?.email as string) || decoded.email || "",
    };
  } catch {
    // Invalid, expired, or revoked session.
    return null;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}
