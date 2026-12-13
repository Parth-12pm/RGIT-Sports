"use client";
import { useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";
import { sportsConfetti } from "./sports/confetti";

const years = ["FE (1st year)", "SE (2nd year)", "TE (3rd year)", "BE (4th year)"];
const sel = "mt-1 block h-11 w-full rounded-lg border-2 border-input bg-background px-3";

export function RegisterForm({ events }: { events: string[] }) {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; error?: string }>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) return setState({ error: data.error ?? "Could not register." });
      form.reset(); sportsConfetti(); setState({ ok: true });
    } catch { setState({ error: "Network error. Please try again." }); }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block font-semibold">Full name<Input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">Email<Input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
        <label className="block font-semibold">Phone<Input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" /></label>
        <label className="block font-semibold">Branch<Input name="branch" required maxLength={40} placeholder="e.g. COMPS" /></label>
        <label className="block font-semibold">Year<select name="year" required defaultValue="" className={sel}><option value="" disabled>Choose year</option>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
      </div>
      <label className="block font-semibold">What are you signing up for?<select name="event" required defaultValue="" className={sel}><option value="" disabled>Choose one</option>{events.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="block font-semibold">Anything else we should know? (optional)<Textarea name="note" maxLength={500} placeholder="Sport you play, positions, availability..." /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Button type="submit" disabled={state.busy}>{state.busy ? "Submitting..." : "Register"}</Button>
      <p role="status" className={state.error ? "text-destructive" : "text-secondary"}>{state.error ?? (state.ok ? "You are registered. The committee will contact you." : "")}</p>
    </form>
  );
}
