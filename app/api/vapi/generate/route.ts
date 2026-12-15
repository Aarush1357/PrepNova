import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

import { getAdminDb } from "@/firebase/admin";
import { getRandomInterviewCover } from "@/lib/utils";

// 1. Initialize provider
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY!,
});

// 2. Select model
const model = google("gemini-3.5-flash-lite");

/**
 * Called by the Vapi interview-generator assistant (defined in
 * constants/index.ts) when a user generates an interview by voice.
 * The assistant passes the signed-in user's id as `userid`
 * (set from the Agent component's variableValues), which lets the
 * generated interview be saved to Firestore under that user.
 */
export async function POST(request: Request) {
  const body = await request.json();
  const { type, role, level, techstack, amount } = body;
  const userId: string | undefined = body.userid ?? body.userId;

  try {
    const { text: questions } = await generateText({
      model,
      prompt: `Prepare questions for a job interview.
        The job role is ${role}.
        The job experience level is ${level}.
        The tech stack used in the job is: ${techstack}.
        The focus between behavioural and technical questions should lean towards: ${type}.
        The amount of questions required is: ${amount}.
        Please return only the questions, without any additional text.
        The questions are going to be read by a voice assistant so do not use "/" or "*" or any other special characters which might break the voice assistant.
        Return the questions formatted like this:
        ["Question 1", "Question 2", "Question 3"]

        Thank you! <3
    `,
    });

    const interview = {
      role,
      type,
      level,
      techstack: String(techstack)
        .split(",")
        .map((item: string) => item.trim())
        .filter(Boolean),
      questions: JSON.parse(questions),
      userId: userId ?? "",
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    const db = getAdminDb();
    if (db && userId) {
      const doc = await db.collection("interviews").add(interview);
      return Response.json(
        { success: true, interview: { id: doc.id, ...interview } },
        { status: 200 }
      );
    }

    // Not signed in or Firestore not configured: still return the
    // generated interview so the voice flow can continue, unsaved.
    return Response.json(
      { success: true, saved: false, interview },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error:", error);
    return Response.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({ success: true, data: "Thank you!" }, { status: 200 });
}
