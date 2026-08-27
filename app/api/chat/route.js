import { NextResponse } from "next/server";
import { CohereClient } from "cohere-ai";

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

/*
  MindMate Knowledge Base
  Small curated knowledge base used for RAG.
*/
const knowledgeBase = [
  {
    topic: "stress",
    content:
      "Stress is a common response to challenging situations. Helpful strategies can include slow breathing, taking short breaks, regular physical activity, maintaining a consistent sleep routine, and talking to someone you trust."
  },
  {
    topic: "anxiety",
    content:
      "Anxiety can involve excessive worry, nervousness, or feeling restless. Grounding techniques such as focusing on your surroundings, slow breathing, and breaking a difficult task into smaller steps may help manage temporary anxiety."
  },
  {
    topic: "sleep",
    content:
      "Good sleep habits include maintaining a consistent sleep schedule, reducing screen use before bedtime, creating a comfortable sleep environment, and avoiding excessive caffeine late in the day."
  },
  {
    topic: "motivation",
    content:
      "When motivation is low, starting with a very small achievable task can make things easier. Setting simple goals, taking breaks, celebrating small progress, and maintaining a routine can support productivity."
  },
  {
    topic: "self care",
    content:
      "Self-care can include adequate sleep, regular meals, physical activity, relaxation, hobbies, social connection, and taking breaks when feeling overwhelmed."
  },
  {
    topic: "relationships",
    content:
      "Healthy relationships involve communication, mutual respect, boundaries, and listening. During conflicts, taking time to calm down and discussing the issue without blaming the other person can be helpful."
  },
  {
    topic: "overwhelmed",
    content:
      "When feeling overwhelmed, try focusing on one small task at a time. Taking slow breaths, stepping away briefly, writing down concerns, and talking to a trusted person can help reduce immediate stress."
  }
];

/*
  Simple keyword-based retrieval.
  Finds the knowledge-base entries most relevant to the user's question.
*/
function retrieveContext(query) {
  const words = query
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const scored = knowledgeBase.map((item) => {
    const text = `${item.topic} ${item.content}`.toLowerCase();

    let score = 0;

    words.forEach((word) => {
      if (text.includes(word)) {
        score++;
      }
    });

    return {
      ...item,
      score,
    };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}

export async function POST(req) {
  try {
    const { message } = await req.json();

    // Validate input
    if (!message || message.trim().length === 0) {
      return NextResponse.json({
        reply: "Please type a message first 🙂",
      });
    }

    // STEP 1: Retrieve relevant information
    const retrievedDocuments = retrieveContext(message);

    const context =
      retrievedDocuments.length > 0
        ? retrievedDocuments
            .map((item) => `[${item.topic}] ${item.content}`)
            .join("\n\n")
        : "No relevant information was found in the knowledge base.";

    // STEP 2: Prompt Engineering
    const prompt = `
You are MindMate, a supportive mental wellness assistant.

Use the following retrieved knowledge to help answer the user's question.

RETRIEVED CONTEXT:
${context}

USER QUESTION:
${message}

INSTRUCTIONS:
- Give a clear, supportive and concise response.
- Use the retrieved context when it is relevant.
- Do not invent facts that are not supported by the context.
- If the context does not contain enough information, clearly say that you do not have enough information.
- Do not diagnose medical or mental health conditions.
- Do not present yourself as a replacement for a doctor or mental health professional.
- Encourage the user to seek professional help when appropriate.
`;

    // STEP 3: Send augmented prompt to Cohere LLM
    const response = await cohere.chat({
      model: "command-a-03-2025",
      message: prompt,
    });

    const reply =
      response?.text ||
      "I’m here with you. Could you tell me a little more?";

    return NextResponse.json({
      reply,
      ragUsed: retrievedDocuments.length > 0,
      sources: retrievedDocuments.map((item) => item.topic),
    });

  } catch (error) {
    console.error("Cohere error:", error);

    // Handle rate limit
    if (error?.statusCode === 429) {
      return NextResponse.json({
        reply:
          "I'm getting many requests right now 😅 Please wait a moment and try again.",
      });
    }

    const fallbackReplies = [
      "That sounds really difficult. I'm here to listen 💙",
      "I'm here with you. Do you want to talk about what happened?",
      "It’s okay to feel overwhelmed. Take your time.",
    ];

    const fallback =
      fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];

    return NextResponse.json({ reply: fallback });
  }
}
