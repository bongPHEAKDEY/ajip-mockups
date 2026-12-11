import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = "gemini-4-hydrogen";

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.startsWith("MY_GE") || apiKey.length < 10) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export function getGeminiErrorStatus(error: unknown): {
  status: number;
  message: string;
} {
  const err = error as { status?: number; message?: string } | null;
  const rawMessage = err?.message || "Unexpected Gemini API error.";

  if (
    err?.status === 429 ||
    rawMessage.includes("spending cap") ||
    rawMessage.includes("RESOURCE_EXHAUSTED")
  ) {
    return {
      status: 429,
      message: "Your Gemini API quota has been exceeded. Please check your billing details.",
    };
  }

  if (
    err?.status === 403 ||
    rawMessage.includes("PERMISSION_DENIED") ||
    rawMessage.includes("API_KEY_INVALID") ||
    rawMessage.includes("API key not valid")
  ) {
    return {
      status: 403,
      message: "Gemini API key is invalid or unauthorized. Please check your server configuration.",
    };
  }

  if (rawMessage.includes("GEMINI_API_KEY is not configured")) {
    return {
      status: 500,
      message: "Gemini API key is not configured on the server.",
    };
  }

  const status = typeof err?.status === "number" && err.status >= 400 && err.status < 600
    ? err.status
    : 500;

  return {
    status,
    message: rawMessage,
  };
}
