import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="mb-8 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <span className="rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#43D9AD] px-2 py-1 text-sm font-bold text-white">
          PN
        </span>
        <span className="text-lg font-extrabold text-white">PrepNOVA</span>
      </Link>
      <nav className="flex items-center gap-5 text-sm font-medium text-light-100">
        <Link href="/home" className="hover:text-white">Dashboard</Link>
        <Link href="/interview" className="hover:text-white">Mock Interview</Link>
        <Link href="/code" className="hover:text-white">Coding</Link>
        <Link href="/logical_reasoning" className="hover:text-white">Reasoning</Link>
      </nav>
    </header>
  );
}
