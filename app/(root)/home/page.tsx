// Depends on the signed-in user (session cookie).
export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

type PracticeCardProps = {
  title: string;
  description: string;
  buttonText: string;
  href: string;
};

function PracticeCard({ title, description, buttonText, href }: PracticeCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-dark-200 p-6 w-full">
      <h3 className="text-primary-200 font-semibold mb-2">{title}</h3>
      <p className="mb-3 text-light-100 text-sm">{description}</p>
      <Link href={href}>
        <Button className="btn-primary text-sm">{buttonText}</Button>
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const user = await getCurrentUser();
  const [userInterviews, latestInterviews] = user
    ? await Promise.all([
        getInterviewsByUserId(user.id),
        getLatestInterviews({ userId: user.id }),
      ])
    : [[], []];

  const hasPastInterviews = userInterviews.length > 0;
  const hasUpcomingInterviews = latestInterviews.length > 0;

  return (
    <>
      <section className="card-cta">
        <div className="flex flex-col gap-4 max-w-lg">
          <h2>Get Interview-Ready with AI-Powered Practice & Feedback</h2>
          <p className="text-lg">Practice real interview questions & get instant feedback</p>
          <Link href="/interview">
            <Button className="btn">Start Interview</Button>
          </Link>
        </div>
        <div className="flex items-center justify-center">
          <Image src="/robot.png" alt="AI Interview Assistant" width={400} height={400} />
        </div>
      </section>

      <section className="mt-10 px-6">
        <h2 className="text-2xl font-bold mb-6">Explore More</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <PracticeCard title="Logical Reasoning Prep" description="Practice common logical reasoning questions and improve your critical thinking." buttonText="Start Reasoning" href="/logical_reasoning" />
          <PracticeCard title="Technical Interview" description="Solve coding problems and technical questions." buttonText="Start Technical" href="/code" />
          <PracticeCard title="Mock Interviews" description="Simulate real interviews with AI-powered feedback." buttonText="Start Mock Interview" href="/interview" />
          <PracticeCard title="Last Year Questions" description="Prepare yourself with previous year questions." buttonText="Start questions" href="/" />
        </div>
      </section>

      <section className="flex flex-col gap-6 mt-8">
        <h2>Your Interviews</h2>

        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews.map((interview) => (
              <InterviewCard
                key={interview.id}
                interviewId={interview.id}
                userId={user?.id}
                role={interview.role}
                type={interview.type}
                techstack={interview.techstack}
                createdAt={interview.createdAt}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center">
              <p className="text-light-100 mb-4">
                {user
                  ? "You haven't taken any interviews yet."
                  : "Sign in to see your saved interviews here."}
              </p>
              <Link href={user ? "/interview" : "/sign-in"}>
                <Button className="btn-primary">{user ? "Generate your first interview" : "Sign in"}</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-6 mt-8">
        <h2>Take an Interview</h2>

        <div className="interviews-section">
          {hasUpcomingInterviews ? (
            latestInterviews.map((interview) => (
              <InterviewCard
                key={interview.id}
                interviewId={interview.id}
                userId={user?.id}
                role={interview.role}
                type={interview.type}
                techstack={interview.techstack}
                createdAt={interview.createdAt}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-light-100">No interviews from other users yet. Generate one above to get started.</div>
          )}
        </div>
      </section>
    </>
  );
}
