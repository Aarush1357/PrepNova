"use client";

import { useRouter } from "next/navigation";
import { signOut as firebaseSignOut } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { auth } from "@/firebase/client";
import { signOut } from "@/lib/actions/auth.action";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    if (auth) {
      try {
        await firebaseSignOut(auth);
      } catch {
        // Server session is already cleared.
      }
    }
    router.push("/");
    router.refresh();
  }

  return (
    <Button variant="outline" onClick={handleSignOut}>
      Sign out
    </Button>
  );
}
