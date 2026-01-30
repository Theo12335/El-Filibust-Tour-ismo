import { GoogleGenerativeAI } from "@google/generative-ai";
import { rizalSystemPrompt } from "@/lib/rizal-data";

export const runtime = "edge";

const genAI = new GoogleGenerativeAI(
  process.env.GOOGLE_GENERATIVE_AI_API_KEY || ""
);

interface ChatHistoryItem {
  role: "user" | "model";
  parts: { text: string }[];
}

// Helper to delay execution
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Retry with exponential backoff
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error as Error;
      const errorMessage = lastError?.message || "";

      // Only retry on rate limit errors
      if (errorMessage.includes("429") || errorMessage.includes("Resource exhausted")) {
        const waitTime = baseDelay * Math.pow(2, i);
        console.log(`Rate limited. Retrying in ${waitTime}ms... (attempt ${i + 1}/${maxRetries})`);
        await delay(waitTime);
      } else {
        throw error;
      }
    }
  }

  throw lastError;
}

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return new Response("Message is required", { status: 400 });
    }

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return new Response(
        "Gemini API key not configured. Please set GOOGLE_GENERATIVE_AI_API_KEY environment variable.",
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-lite",
      systemInstruction: rizalSystemPrompt,
    });

    // Format history for Gemini
    const formattedHistory: ChatHistoryItem[] = (history || []).map(
      (msg: { role: "user" | "assistant"; content: string }) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      })
    );

    const chat = model.startChat({
      history: formattedHistory,
    });

    // Use retry logic for the API call
    const result = await retryWithBackoff(
      () => chat.sendMessageStream(message),
      3,
      2000
    );

    // Create a ReadableStream for streaming response
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(new TextEncoder().encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);

    const errorMessage = error instanceof Error ? error.message : "An error occurred";

    // Check for rate limit error
    if (errorMessage.includes("429") || errorMessage.includes("Resource exhausted")) {
      return new Response(
        "Pasensya na, kaibigan! I am receiving too many visitors at the moment. Please wait a moment and try again. (Rate limit exceeded)",
        { status: 429 }
      );
    }

    return new Response(errorMessage, { status: 500 });
  }
}
