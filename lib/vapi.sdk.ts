import Vapi from "@vapi-ai/web";

// Public web token from Vercel env (NEXT_PUBLIC_VAPI_WEB_TOKEN).
export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);
