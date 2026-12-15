import CodeQuestions from "./components/CodeQuestions";
import SiteHeader from "@/components/SiteHeader";

export default function CodePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col p-6">
      <SiteHeader />
      <h1 className="text-3xl font-bold mb-6">Coding Practice</h1>
      <CodeQuestions />
    </main>
  );
}