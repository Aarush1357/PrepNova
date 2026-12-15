// Depends on the signed-in user (session cookie).
export const dynamic = "force-dynamic";

import Link from "next/link";

import Agent from "@/components/Agent";
import GenerateInterviewForm from "@/components/GenerateInterviewForm";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async () => {
  const user = await getCurrentUser();

  return (
    <>
      <h3>Interview generation</h3>

      {!user && (
        <p className="rounded-xl border border-yellow-400/40 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-100">
          You are not signed in, so this interview will not be saved.{" "}
          <Link href="/sign-in" className="font-bold text-white underline underline-offset-2">
            Sign in
          </Link>{" "}
          to save it to your dashboard.
        </p>
      )}

      <Agent
        userName={user?.name || "User"}
        userId={user?.id}
        type="generate"
      />

      <GenerateInterviewForm userId={user?.id} />
    </>
  );
};

export default Page;
