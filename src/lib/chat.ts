// Shared by the chat widget and the chat function.
export type ChatMessage = { role: "user" | "assistant"; content: string };

export const MAX_USER_CHARS = 1000;
export const MAX_ASSISTANT_CHARS = 8000;
/** Must be odd: roles alternate, and a request starts and ends with the user. */
export const MAX_HISTORY = 11;

/** Returns the messages if the request body is valid, otherwise null. */
export function parseMessages(body: unknown): ChatMessage[] | null {
  if (typeof body !== "object" || body === null || !("messages" in body)) return null;
  const { messages } = body;
  if (!Array.isArray(messages) || messages.length > MAX_HISTORY || messages.length % 2 === 0) return null;

  const parsed: ChatMessage[] = [];
  for (const [i, message] of messages.entries()) {
    const role = i % 2 === 0 ? "user" : "assistant";
    const limit = role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS;
    const content: unknown = message?.content;
    if (message?.role !== role || typeof content !== "string") return null;
    if (!content.trim() || content.length > limit) return null;
    parsed.push({ role, content });
  }
  return parsed;
}
