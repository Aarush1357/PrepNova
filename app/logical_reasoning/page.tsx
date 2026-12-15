import LogicalQuestions from "./components/LogicalQuestions";
import SiteHeader from "@/components/SiteHeader";

export default function LogicalReasoningPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col p-6">
      <SiteHeader />
      <h1 className="text-3xl font-bold mb-6">Logical Reasoning</h1>
      <LogicalQuestions />
    </main>
  );
}