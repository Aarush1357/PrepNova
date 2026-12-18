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

// In-memory cache for generated question sets. Common combinations
// (e.g. Frontend Developer / entry / React) repeat often, and a cache
// hit returns in milliseconds instead of a multi-second model call.
// Per-instance only; entries expire after 1 hour.
type CacheEntry = { questions: string[]; expiresAt: number };
const questionCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 200;

function cacheKey(parts: {
  type: string;
  role: string;
  level: string;
  techstack: string;
  amount: number;
}) {
  return [parts.type, parts.role, parts.level, parts.techstack, parts.amount]
    .map((value) => String(value).trim().toLowerCase())
    .join("|");
}

/**
 * Called by the Vapi interview-generator assistant (defined in
 * constants/index.ts) when a user generates an interview by voice.
 * The assistant passes the signed-in user's id as `userid`
 * (set from the Agent component's variableValues), which lets the
 * generated interview be saved to Firestore under that user.
 */
export async function POST(request: Request) {
  const startedAt = Date.now();
  const body = await request.json();
  const { type, role, level, techstack, amount } = body;
  const userId: string | undefined = body.userid ?? body.userId;
  const questionCount = Math.min(Math.max(Number(amount) || 3, 1), 10);

  try {
    const key = cacheKey({ type, role, level, techstack, amount: questionCount });
    const cached = questionCache.get(key);
    let questions: string[];
    let cacheHit = false;

    if (cached && cached.expiresAt > Date.now()) {
      questions = cached.questions;
      cacheHit = true;
    } else {
      const { text } = await generateText({
        model,
        // Cap output so the model stops after the questions instead
        // of generating extra text. ~120 tokens per question is ample.
        maxOutputTokens: questionCount * 120,
        prompt: `Prepare ${questionCount} job interview questions.
Role: ${role}. Experience level: ${level}. Tech stack: ${techstack}.
Focus: ${type} (lean towards this over the other type).
Return only a JSON array of question strings, no other text.
Questions will be read by a voice assistant: no "/" or "*" or special characters.
Format: ["Question 1", "Question 2", "Question 3"]`,
      });
      questions = JSON.parse(text);

      if (questionCache.size >= CACHE_MAX_ENTRIES) {
        const oldestKey = questionCache.keys().next().value;
        if (oldestKey) questionCache.delete(oldestKey);
      }
      questionCache.set(key, {
        questions,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
    }

    const interview = {
      role,
      type,
      level,
      techstack: String(techstack)
        .split(",")
        .map((item: string) => item.trim())
        .filter(Boolean),
      questions,
      userId: userId ?? "",
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    const generationMs = Date.now() - startedAt;
    const timingHeaders = {
      "Server-Timing": `generate;dur=${generationMs}`,
      "X-Cache": cacheHit ? "HIT" : "MISS",
    };

    const db = getAdminDb();
    if (db && userId) {
      const doc = await db.collection("interviews").add(interview);
      return Response.json(
        { success: true, interview: { id: doc.id, ...interview } },
        { status: 200, headers: timingHeaders }
      );
    }

    // Not signed in or Firestore not configured: still return the
    // generated interview so the voice flow can continue, unsaved.
    return Response.json(
      { success: true, saved: false, interview },
      { status: 200, headers: timingHeaders }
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
