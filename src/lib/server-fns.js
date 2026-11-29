import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const LANGUAGE_NAMES = { en: "English", te: "Telugu", hi: "Hindi" };

const TONE_NAMES = {
  romantic: "romantic and tender",
  warm: "warm and heartfelt",
  formal: "formal and elegant",
  playful: "light and playful",
  poetic: "poetic and lyrical",
};

const OCCASION_NAMES = {
  wedding: "a wedding",
  birthday: "a birthday celebration",
  engagement: "an engagement",
  anniversary: "a wedding anniversary",
  "baby-shower": "a baby shower",
  graduation: "a graduation",
};

// Writes the personal message line for the invitation. Runs on the app's own AI
// credits, so the caller must be signed in.
export const generateInvitationMessage = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      occasion: z.string().max(40),
      language: z.enum(["en", "te", "hi"]),
      tone: z.string().max(30),
      partner1: z.string().max(80).optional().default(""),
      partner2: z.string().max(80).optional().default(""),
      date: z.string().max(30).optional().default(""),
      venue: z.string().max(160).optional().default(""),
      extra: z.string().max(300).optional().default(""),
    }),
  )
  .handler(async ({ data, context }) => {
    const names = [data.partner1, data.partner2].filter(Boolean).join(" & ");
    const language = LANGUAGE_NAMES[data.language] || "English";
    const tone = TONE_NAMES[data.tone] || "warm and heartfelt";
    const occasion = OCCASION_NAMES[data.occasion] || "a celebration";

    const prompt = [
      `Write the short personal message that appears on a printed invitation for ${occasion}.`,
      names ? `Names on the invitation: ${names}.` : "",
      data.date ? `Date: ${data.date}.` : "",
      data.venue ? `Venue: ${data.venue}.` : "",
      data.extra ? `The host mentioned: ${data.extra}.` : "",
      `Tone: ${tone}.`,
      `Write in ${language}, using that language's own script.`,
      "One or two sentences, at most 28 words, suitable to be printed in small italic type.",
      "Do not include quotation marks, emoji, hashtags, or any explanation.",
      "Return only the message text.",
    ]
      .filter(Boolean)
      .join("\n");

    const response = await context
      .getBase44()
      .asServiceRole.integrations.Core.InvokeLLM({ prompt });

    const message = String(response || "")
      .trim()
      .replace(/^["“'`]+|["”'`]+$/g, "")
      .slice(0, 600);

    if (!message) throw new Error("No message was generated. Please try again.");
    return { message };
  });