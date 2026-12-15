import Link from "next/link";
import { ReactNode } from "react";

import SignOutButton from "@/components/SignOutButton";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Layout = async ({ children }: { children: ReactNode }) => {
  const user = await getCurrentUser();

  return (
    <div className="root-layout">
      <nav className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <h2 className="text-primary-100">PrepNOVA Interview</h2>
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-light-100">
              {user.name || user.email}
            </span>
            <SignOutButton />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost">
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild className="btn-primary">
              <Link href="/sign-up">Sign up</Link>
            </Button>
          </div>
        )}
      </nav>
      {children}
    </div>
  );
};

export default Layout;
