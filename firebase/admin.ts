import admin from "firebase-admin";

/**
 * Server-side Firebase Admin access.
 *
 * Initialised lazily from environment variables so the app still builds
 * and runs (with auth/persistence disabled) when Firebase has not been
 * configured yet. Set these in .env.local / your host's env settings:
 *
 *   FIREBASE_PROJECT_ID
 *   FIREBASE_CLIENT_EMAIL
 *   FIREBASE_PRIVATE_KEY   (from the service-account JSON; keep the
 *                           literal \n sequences, they are unescaped here)
 *
 * Never expose these values to the browser or commit them to git.
 */

let app: admin.app.App | null = null;
let initAttempted = false;

function getAdminApp(): admin.app.App | null {
  if (app) return app;
  if (initAttempted) return null;
  initAttempted = true;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.trim()
    .replace(/^"|"$/g, "")
    .replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  try {
    app =
      admin.apps.length > 0
        ? admin.app()
        : admin.initializeApp({
            credential: admin.credential.cert({
              projectId,
              clientEmail,
              privateKey,
            }),
          });
    return app;
  } catch (error) {
    console.error("Failed to initialise Firebase Admin:", error);
    return null;
  }
}

export function isFirebaseAdminConfigured(): boolean {
  return getAdminApp() !== null;
}

export function getAdminAuth(): admin.auth.Auth | null {
  const adminApp = getAdminApp();
  return adminApp ? adminApp.auth() : null;
}

export function getAdminDb(): admin.firestore.Firestore | null {
  const adminApp = getAdminApp();
  return adminApp ? adminApp.firestore() : null;
}
