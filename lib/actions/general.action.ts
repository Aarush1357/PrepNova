"use server";

import { generateObject } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { feedbackSchema } from "@/constants";
import { getAdminDb } from "@/firebase/admin";

// 1. Initialize Google provider
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY!,
});

// 2. Select the model
const model = google("gemini-3.5-flash-lite");

interface GeneratedFeedback {
  totalScore: number;
  categoryScores: Array<{ name: string; score: number; comment: string }>;
  strengths: string[];
  areasForImprovement: string[];
  finalAssessment: string;
}

/**
 * Generate feedback for an interview transcript with Gemini.
 *
 * When interviewId + userId are provided and Firestore is configured,
 * the feedback is saved to the `feedback` collection (updating the
 * existing document when feedbackId is given) and its id is returned.
 * Without them, feedback is still generated and returned, just not saved.
 */
export async function createFeedback(
  params: CreateFeedbackParams
): Promise<{
  success: boolean;
  feedback?: GeneratedFeedback;
  feedbackId?: string;
}> {
  const { interviewId, userId, transcript, feedbackId } = params;

  try {
    const formattedTranscript = transcript
      .map((sentence) => `- ${sentence.role}: ${sentence.content}\n`)
      .join("");

    const { object } = await generateObject({
      model,
      schema: feedbackSchema,
      prompt: `
        You are an AI interviewer analyzing a mock interview. Your task is to evaluate the candidate based on structured categories. Be thorough and detailed in your analysis.
        Transcript:
        ${formattedTranscript}
      `,
      system:
        "You are a professional interviewer analyzing a mock interview. Your task is to evaluate the candidate based on structured categories",
    });

    const feedback: GeneratedFeedback = {
      totalScore: object.totalScore,
      categoryScores: object.categoryScores,
      strengths: object.strengths,
      areasForImprovement: object.areasForImprovement,
      finalAssessment: object.finalAssessment,
    };

    const db = getAdminDb();
    if (db && interviewId && userId) {
      const data = {
        ...feedback,
        interviewId,
        userId,
        createdAt: new Date().toISOString(),
      };

      if (feedbackId) {
        await db.collection("feedback").doc(feedbackId).set(data);
        return { success: true, feedback, feedbackId };
      }

      const doc = await db.collection("feedback").add(data);
      return { success: true, feedback, feedbackId: doc.id };
    }

    return { success: true, feedback };
  } catch (error) {
    console.error("Error generating feedback:", error);
    return { success: false };
  }
}

function toInterview(
  id: string,
  data: Record<string, unknown>
): Interview {
  return {
    id,
    role: (data.role as string) ?? "",
    level: (data.level as string) ?? "",
    questions: (data.questions as string[]) ?? [],
    techstack: (data.techstack as string[]) ?? [],
    createdAt: (data.createdAt as string) ?? "",
    userId: (data.userId as string) ?? "",
    type: (data.type as string) ?? "",
    finalized: Boolean(data.finalized),
  };
}

export async function getInterviewById(
  id: string
): Promise<Interview | null> {
  const db = getAdminDb();
  if (!db) return null;

  try {
    const doc = await db.collection("interviews").doc(id).get();
    if (!doc.exists) return null;
    return toInterview(doc.id, doc.data() ?? {});
  } catch (error) {
    console.error("Error fetching interview:", error);
    return null;
  }
}

export async function getFeedbackByInterviewId(
  params: GetFeedbackByInterviewIdParams
): Promise<Feedback | null> {
  const { interviewId, userId } = params;
  const db = getAdminDb();
  if (!db || !userId) return null;

  try {
    const snapshot = await db
      .collection("feedback")
      .where("interviewId", "==", interviewId)
      .where("userId", "==", userId)
      .limit(1)
      .get();

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return { id: doc.id, ...(doc.data() as Omit<Feedback, "id">) };
  } catch (error) {
    console.error("Error fetching feedback:", error);
    return null;
  }
}

export async function getInterviewsByUserId(
  userId: string
): Promise<Interview[]> {
  const db = getAdminDb();
  if (!db || !userId) return [];

  try {
    const snapshot = await db
      .collection("interviews")
      .where("userId", "==", userId)
      .get();

    return snapshot.docs
      .map((doc) => toInterview(doc.id, doc.data()))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    console.error("Error fetching user interviews:", error);
    return [];
  }
}

/** Latest finalized interviews created by other users. */
export async function getLatestInterviews(
  params: GetLatestInterviewsParams
): Promise<Interview[]> {
  const { userId, limit = 20 } = params;
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snapshot = await db
      .collection("interviews")
      .where("finalized", "==", true)
      .get();

    return snapshot.docs
      .map((doc) => toInterview(doc.id, doc.data()))
      .filter((interview) => interview.userId !== userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  } catch (error) {
    console.error("Error fetching latest interviews:", error);
    return [];
  }
}
