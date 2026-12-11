"use client";
import { useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";
import { sportsConfetti } from "./sports/confetti";

export function ContactForm() {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; error?: string }>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) return setState({ error: data.error ?? "Could not send." });
      form.reset(); sportsConfetti(); setState({ ok: true });
    } catch { setState({ error: "Network error. Please try again." }); }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block font-semibold">Name<Input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
      <label className="block font-semibold">Email<Input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
      <label className="block font-semibold">Subject<Input name="subject" required minLength={2} maxLength={120} /></label>
      <label className="block font-semibold">Message<Textarea name="message" required minLength={10} maxLength={1500} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Button type="submit" disabled={state.busy}>{state.busy ? "Sending..." : "Send message"}</Button>
      <p role="status" className={state.error ? "text-destructive" : "text-secondary"}>{state.error ?? (state.ok ? "Message sent. We will get back to you." : "")}</p>
    </form>
  );
}
