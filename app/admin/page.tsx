import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getContent, getMessages } from "@/lib/store";
import { Dashboard } from "@/components/admin/dashboard";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export default async function Admin() {
  if (!(await isAdmin())) redirect("/login");
  const [content, messages] = await Promise.all([getContent(), getMessages()]);
  return <Dashboard initial={content} initialMessages={messages} />;
}
