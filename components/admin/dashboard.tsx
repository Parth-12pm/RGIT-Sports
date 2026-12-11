"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Content, Message } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme";
import { Editor, type Json } from "./editor";

const tabs = [["home", "Landing page"], ["about", "About"], ["activities", "Activities"], ["team", "Team"], ["contact", "Contact"], ["site", "Header and footer"], ["seo", "SEO"], ["messages", "Messages"]] as const;
type Tab = (typeof tabs)[number][0];

export function Dashboard({ initial, initialMessages }: { initial: Content; initialMessages: Message[] }) {
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [messages, setMessages] = useState(initialMessages);
  const [tab, setTab] = useState<Tab>("home");
  const [status, setStatus] = useState("");
  const dirty = content !== saved;
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function save() {
    setStatus("Saving...");
    try {
      const res = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(content) });
      if (res.status === 401) return setStatus("Session expired. Log in again in a new tab, then press Save.");
      const data = (await res.json()) as { error?: string };
      if (!res.ok) return setStatus(data.error ?? "Save failed");
      setSaved(content); setStatus("Saved. The site is updated.");
    } catch { setStatus("Network error. Not saved."); }
  }
  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) setMessages((m) => m.filter((x) => x.id !== id)); else setStatus("Could not delete. Log in again.");
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); window.location.assign("/login"); }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 p-4 md:grid-cols-[230px_1fr]">
      <aside className="md:sticky md:top-4 md:self-start">
        <div className="mb-4 flex items-center gap-2"><Image src="/logo.png" alt="" width={40} height={40} className="rounded-full bg-white p-0.5" /><span className="font-display text-xl">RGIT Admin</span></div>
        <nav aria-label="Sections" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">
          {tabs.map(([k, label]) => (
            <Button key={k} variant={tab === k ? "accent" : "ghost"} className="shrink-0 justify-start md:w-full" onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined}>
              {label}{k === "messages" ? ` (${messages.length})` : ""}
            </Button>
          ))}
        </nav>
        <div className="mt-4 flex gap-2 md:flex-col">
          <Button asChild variant="outline"><a href="/" target="_blank">View site</a></Button>
          <Button variant="ghost" onClick={logout}>Log out</Button>
          <div className="hidden md:block"><ThemeToggle /></div>
        </div>
      </aside>
      <main>
        <div className="sticky top-0 z-10 bg-background pb-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl text-primary">{tabs.find(([k]) => k === tab)?.[1]}</h1>
            <Button onClick={save} disabled={!dirty}>Save changes</Button>
          </div>
          <p role="status" className="mt-1 min-h-6 font-semibold">{status || (dirty ? "You have unsaved changes." : "")}</p>
          <div className="truck-band rounded-full" />
        </div>
        {tab === "messages" ? (
          <div className="space-y-3">
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map((m) => <Card key={m.id}><p className="font-bold">{m.subject}</p><p className="text-sm text-muted-foreground">{m.name} · {m.email} · {new Date(m.at).toLocaleDateString("en-IN")}</p><p className="my-2 whitespace-pre-wrap">{m.message}</p><Button variant="destructive" size="sm" onClick={() => remove(m.id)}>Delete</Button></Card>)}
          </div>
        ) : (
          <Card key={tab}><Editor field={tab} value={content[tab] as unknown as Json} onChange={(v) => { setStatus(""); setContent((c) => ({ ...c, [tab]: v }) as Content); }} /></Card>
        )}
      </main>
    </div>
  );
}
