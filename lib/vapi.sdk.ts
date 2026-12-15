import Vapi from "@vapi-ai/web";

// Public web token (NEXT_PUBLIC_VAPI_WEB_TOKEN) — must allow transient assistants.
export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);
