"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    const password = new FormData(e.currentTarget).get("password");
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (res.ok) return window.location.assign("/admin");
      setError(((await res.json()) as { error?: string }).error ?? "Login failed");
    } catch { setError("Network error"); }
    setBusy(false);
  }
  return (
    <Card className="painted w-full max-w-sm">
      <h1 className="mb-4 text-3xl text-primary">Admin login</h1>
      <form onSubmit={submit} className="space-y-4">
        <label className="block font-semibold">Password<Input type="password" name="password" required autoComplete="current-password" /></label>
        <Button type="submit" className="w-full" disabled={busy}>{busy ? "Checking..." : "Log in"}</Button>
        <p role="alert" className="text-destructive">{error}</p>
      </form>
      <Link href="/" className="text-sm underline">Back to the site</Link>
    </Card>
  );
}
