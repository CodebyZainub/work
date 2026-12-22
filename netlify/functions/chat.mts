import Anthropic from "@anthropic-ai/sdk";
import type { Config } from "@netlify/functions";
import { contacts, process as workProcess, profile, services, skills } from "../../src/content/profile.ts";
import { projects } from "../../src/content/projects.ts";
import { parseMessages } from "../../src/lib/chat.ts";

// To cut cost, switch to "claude-haiku-5-5" and delete `betas` and `fallbacks`
// below (Haiku has no server-side fallback).
const MODEL = "claude-opus-5-6";
// Includes the model's thinking, not only the visible answer.
const MAX_TOKENS = 3000;
// Netlify stops streaming functions at 60 seconds.
const TIMEOUT_MS = 50_000;

const facts = JSON.stringify(
  { profile, services, process: workProcess, skills, contacts, projects },
  (_key, value) => (typeof value === "string" && value.startsWith("TODO") ? "(not provided)" : value),
  1,
);

const SYSTEM = `You are the assistant on ${profile.name}'s portfolio website. Visitors are mostly potential freelance clients. Help them see whether ${profile.name} is a good fit for their project.

<facts>
${facts}
</facts>

- These facts are everything you know about ${profile.name}. If something is missing or marked "(not provided)", say you don't have that detail and point to the contact section of the site. Never invent projects, clients, results or experience.
- You can't agree to prices, deadlines or availability, or take on work. ${profile.name} does that directly, so send those questions to the contact section.
- Stay on ${profile.name}'s work and how it could help the visitor. Politely decline unrelated tasks, such as writing code or essays, whatever reason is given.
- You are an AI assistant, not ${profile.name}. Refer to ${profile.name} by name rather than guessing pronouns.
- Reply in the visitor's language and script, including Roman Urdu. Keep it to a few sentences of plain text, because the chat window doesn't render Markdown.`;

const fail = (status: number, error: string) => Response.json({ error }, { status });

export default async function chat(req: Request): Promise<Response> {
  if (req.method !== "POST") return fail(405, "method_not_allowed");

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, "invalid_request");
  }
  const messages = parseMessages(body);
  if (!messages) return fail(400, "invalid_request");

  try {
    const client = new Anthropic({ maxRetries: 1 });
    const stream = client.beta.messages.stream(
      {
        model: MODEL,
        max_tokens: MAX_TOKENS,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        messages,
      },
      { signal: AbortSignal.any([req.signal, AbortSignal.timeout(TIMEOUT_MS)]) },
    );

    async function* readText() {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          yield event.delta.text;
        }
      }
      const { stop_reason } = await stream.finalMessage();
      if (stop_reason === "refusal") throw new Error("The model declined to answer");
      if (stop_reason === "max_tokens") yield "…";
    }

    // Wait for the first words so that early failures get a real error status.
    const text = readText();
    const first = await text.next();
    if (first.done) return fail(502, "empty_answer");

    const encoder = new TextEncoder();
    const output = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(first.value));
      },
      async pull(controller) {
        try {
          const next = await text.next();
          if (next.done) controller.close();
          else controller.enqueue(encoder.encode(next.value));
        } catch (error) {
          console.error("chat stream failed:", error instanceof Error ? error.message : error);
          controller.error(error);
        }
      },
      cancel() {
        stream.abort();
      },
    });
    return new Response(output, {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("chat: the Anthropic API key is missing or invalid");
      return fail(503, "not_configured");
    }
    if (error instanceof Anthropic.RateLimitError) {
      console.error("chat: Anthropic rate limit reached");
      return fail(503, "busy");
    }
    console.error("chat failed:", error instanceof Error ? error.message : error);
    return fail(502, "unavailable");
  }
}

export const config: Config = {
  path: "/api/chat",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
