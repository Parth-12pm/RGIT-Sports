"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Content, Message, Registration } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme";
import { Editor, type Json } from "./editor";
import { GalleryUploader } from "./gallery-uploader";

const tabs = [["home", "Landing page"], ["about", "About"], ["activities", "Activities"], ["gallery", "Gallery photos"], ["team", "Team"], ["contact", "Contact"], ["site", "Header and footer"], ["seo", "SEO"], ["registrations", "Registrations"], ["messages", "Messages"]] as const;
type Tab = (typeof tabs)[number][0];

export function Dashboard({ initial, initialMessages, initialRegistrations }: { initial: Content; initialMessages: Message[]; initialRegistrations: Registration[] }) {
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [messages, setMessages] = useState(initialMessages);
  const [regs, setRegs] = useState(initialRegistrations);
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
  async function removeReg(id: string) {
    if (!confirm("Delete this registration?")) return;
    const res = await fetch(`/api/admin/registrations?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) setRegs((m) => m.filter((x) => x.id !== id)); else setStatus("Could not delete. Log in again.");
  }
  function csv(name: string, rows: Record<string, string>[]) {
    if (!rows.length) return;
    const cols = Object.keys(rows[0]!);
    const esc = (v: string) => `"${/^[=+\-@]/.test(v) ? "'" : ""}${v.replace(/"/g, '""')}"`; // the leading quote stops spreadsheets running formulas
    const text = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c] ?? "")).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + text], { type: "text/csv" }));
    a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); window.location.assign("/login"); }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 p-4 md:grid-cols-[230px_1fr]">
      <aside className="md:sticky md:top-4 md:self-start">
        <div className="mb-4 flex items-center gap-2"><Image src="/logo.png" alt="" width={40} height={40} className="rounded-full bg-white p-0.5" /><span className="font-display text-xl">RGIT Admin</span></div>
        <nav aria-label="Sections" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">
          {tabs.map(([k, label]) => (
            <Button key={k} variant={tab === k ? "accent" : "ghost"} className="shrink-0 justify-start md:w-full" onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined}>
              {label}{k === "messages" ? ` (${messages.length})` : k === "registrations" ? ` (${regs.length})` : ""}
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
            {tab === "registrations" ? <Button onClick={() => csv("registrations", regs.map((r) => ({ Date: new Date(r.at).toLocaleString("en-IN"), Name: r.name, Email: r.email, Phone: r.phone, Branch: r.branch, Year: r.year, Event: r.event, Note: r.note })))} disabled={!regs.length}>Download CSV</Button> : tab === "messages" ? <Button onClick={() => csv("messages", messages.map((m) => ({ Date: new Date(m.at).toLocaleString("en-IN"), Name: m.name, Email: m.email, Subject: m.subject, Message: m.message })))} disabled={!messages.length}>Download CSV</Button> : <Button onClick={save} disabled={!dirty}>Save changes</Button>}
          </div>
          <p role="status" className="mt-1 min-h-6 font-semibold">{status || (dirty ? "You have unsaved changes." : "")}</p>
          <div className="truck-band rounded-full" />
        </div>
        {tab === "registrations" ? (
          <div className="space-y-3">
            {regs.length === 0 && <p>No registrations yet. People sign up at /register.</p>}
            {regs.map((r) => <Card key={r.id}><p className="font-bold">{r.name} <span className="font-normal text-primary">for {r.event}</span></p><p className="text-sm text-muted-foreground">{r.branch}, {r.year} · {r.email} · {r.phone} · {new Date(r.at).toLocaleDateString("en-IN")}</p>{r.note && <p className="my-2 whitespace-pre-wrap">{r.note}</p>}<Button className="mt-2" variant="destructive" size="sm" onClick={() => removeReg(r.id)}>Delete</Button></Card>)}
          </div>
        ) : tab === "messages" ? (
          <div className="space-y-3">
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map((m) => <Card key={m.id}><p className="font-bold">{m.subject}</p><p className="text-sm text-muted-foreground">{m.name} · {m.email} · {new Date(m.at).toLocaleDateString("en-IN")}</p><p className="my-2 whitespace-pre-wrap">{m.message}</p><Button variant="destructive" size="sm" onClick={() => remove(m.id)}>Delete</Button></Card>)}
          </div>
        ) : tab === "gallery" ? (
          <Card key={tab}>
            <GalleryUploader events={content.activities.events.map((e) => e.name)} onAdd={(items) => { setStatus(""); setContent((c) => ({ ...c, activities: { ...c.activities, gallery: [...items, ...c.activities.gallery] } })); }} />
            <Editor field="gallery" value={content.activities.gallery as unknown as Json} onChange={(v) => { setStatus(""); setContent((c) => ({ ...c, activities: { ...c.activities, gallery: v as Content["activities"]["gallery"] } })); }} />
          </Card>
        ) : (
          <Card key={tab}><Editor field={tab} value={content[tab as Exclude<Tab, "gallery" | "registrations" | "messages">] as unknown as Json} onChange={(v) => { setStatus(""); setContent((c) => ({ ...c, [tab]: v }) as Content); }} /></Card>
        )}
      </main>
    </div>
  );
}
