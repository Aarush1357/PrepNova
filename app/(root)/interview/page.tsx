// Depends on the signed-in user (session cookie).
export const dynamic = "force-dynamic";

import Link from "next/link";

import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async () => {
  const user = await getCurrentUser();

  return (
    <>
      <h3>Interview generation</h3>

      {!user && (
        <p className="text-sm text-light-100">
          You are not signed in, so this interview will not be saved.{" "}
          <Link href="/sign-in" className="font-semibold text-primary-200">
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
    </>
  );
};

export default Page;
