import { NextResponse } from "next/server";
import { CohereClient } from "cohere-ai";

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

export async function POST(req) {
  try {
    const { message } = await req.json();

    // Validate input
    if (!message || message.trim().length === 0) {
      return NextResponse.json({
        reply: "Please type a message first 🙂",
      });
    }

    // Call Cohere
    const response = await cohere.chat({
      model: "command-a-03-2025",
      message,
    });

    const reply =
      response?.text ||
      "I’m here with you. Could you tell me a little more?";

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Cohere error:", error);

    // Handle rate limit (429)
    if (error?.statusCode === 429) {
      return NextResponse.json({
        reply:
          "I'm getting many requests right now 😅 Please wait a moment and try again.",
      });
    }

    // Safe fallback replies (VERY good for mental health apps)
    const fallbackReplies = [
      "That sounds really difficult. I'm here to listen 💙",
      "Conflicts with friends can be very painful. Do you want to talk about it?",
      "I'm here with you. What happened next?",
      "It’s okay to feel overwhelmed. Take your time.",
    ];

    const fallback =
      fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];

    return NextResponse.json({ reply: fallback });
  }
}
