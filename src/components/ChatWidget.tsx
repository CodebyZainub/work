"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { MAX_HISTORY, MAX_USER_CHARS, type ChatMessage } from "@/lib/chat";

const suggestions = ["What can you build for my business?", "Which projects are most relevant to me?"];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, error]);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(history);
    setDraft("");
    setError("");
    setBusy(true);

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // An odd count keeps the first message a user message.
        body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
      });
      if (res.status === 429) throw new Error("Too many messages. Please wait a minute and try again.");
      if (!res.ok || !res.body || !res.headers.get("content-type")?.startsWith("text/plain")) {
        throw new Error("The assistant isn't available right now.");
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        setMessages([...history, { role: "assistant", content: reply }]);
      }
    } catch (cause) {
      // Drop the unfinished exchange so the next request still alternates roles.
      setMessages(messages);
      setDraft(content);
      setError(
        cause instanceof Error && !(cause instanceof TypeError)
          ? cause.message
          : "The connection dropped before the answer finished.",
      );
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  const waiting = busy && messages.at(-1)?.role === "user";

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      {open && (
        <section
          id="chat-panel"
          aria-label={`Chat with ${profile.name}'s AI assistant`}
          className="flex h-[min(32rem,calc(100svh-7rem))] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-xl border border-line bg-panel shadow-2xl shadow-black/50"
        >
          <div className="border-b border-line px-4 py-3">
            <h2 className="font-semibold">Ask about my work</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Answers come from AI and can be wrong. Messages are sent to Anthropic, so please leave out private details.
            </p>
          </div>
          <div ref={log} role="log" aria-busy={busy} tabIndex={0} aria-label="Conversation" className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 &&
              suggestions.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => void send(text)}
                  className="block w-full cursor-pointer rounded-md border border-line px-3 py-2 text-left transition-colors hover:border-amber"
                >
                  {text}
                </button>
              ))}
            {messages.map((message, i) => (
              <p
                key={i}
                dir="auto"
                className={`whitespace-pre-wrap break-words leading-relaxed ${
                  message.role === "user" ? "ml-8 rounded-lg bg-line px-3 py-2" : ""
                }`}
              >
                <span className="sr-only">{message.role === "user" ? "You: " : "Assistant: "}</span>
                {message.content}
              </p>
            ))}
            {waiting && <p className="text-muted motion-safe:animate-pulse">Thinking…</p>}
            {error && (
              <p role="alert" className="rounded-md border border-line p-3">
                {error}{" "}
                <Link href="/#contact" onClick={() => setOpen(false)} className="text-amber underline underline-offset-4">
                  Contact me directly
                </Link>
              </p>
            )}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-3">
            <input
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={MAX_USER_CHARS}
              aria-label="Your message"
              placeholder="Type a question"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-md border border-line bg-ink px-3 py-2 placeholder:text-muted"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="cursor-pointer rounded-md bg-amber px-4 py-2 font-semibold text-ink disabled:cursor-default disabled:bg-line disabled:text-muted"
            >
              Send
            </button>
          </form>
        </section>
      )}
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        className="cursor-pointer rounded-full bg-amber px-5 py-3 font-semibold text-ink shadow-lg shadow-black/40 transition-colors hover:bg-paper"
      >
        {open ? (
          "Close chat"
        ) : (
          <>
            Ask <span className="hidden sm:inline">my </span>AI<span className="hidden sm:inline"> assistant</span>
          </>
        )}
      </button>
    </div>
  );
}
