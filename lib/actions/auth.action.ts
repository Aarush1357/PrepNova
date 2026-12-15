"use server";

/**
 * Auth is not wired up yet: the Firebase Admin implementation that used
 * to live here was fully commented out, which left this file with no
 * exports and broke every page importing getCurrentUser.
 *
 * Until Firebase (or another auth provider) is configured, there is no
 * signed-in user, so getCurrentUser returns null and pages fall back to
 * their signed-out behaviour. The previous commented implementation is
 * preserved in git history.
 */
export async function getCurrentUser(): Promise<User | null> {
  return null;
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}
