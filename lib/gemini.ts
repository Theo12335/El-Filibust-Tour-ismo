import { GoogleGenerativeAI } from "@google/generative-ai";
import { rizalSystemPrompt } from "./rizal-data";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-lite",
  systemInstruction: rizalSystemPrompt,
});

export interface ChatHistoryItem {
  role: "user" | "model";
  parts: { text: string }[];
}

export function formatHistoryForGemini(
  history: Array<{ role: "user" | "assistant"; content: string }>
): ChatHistoryItem[] {
  return history.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [{ text: msg.content }],
  }));
}

export async function* streamChat(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }>
): AsyncGenerator<string> {
  const chat = geminiModel.startChat({
    history: formatHistoryForGemini(history),
  });

  const result = await chat.sendMessageStream(message);

  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) {
      yield text;
    }
  }
}
