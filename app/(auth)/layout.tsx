import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="root-layout">
      <nav>
        <Link href="/" className="flex items-center gap-2">
          <h2 className="text-primary-100">PrepNOVA Interview</h2>
        </Link>
      </nav>
      <main className="flex flex-1 items-center justify-center py-10">
        {children}
      </main>
    </div>
  );
}
