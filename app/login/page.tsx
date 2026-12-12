import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };
export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  return <main className="jaali flex min-h-screen items-center justify-center p-4"><LoginForm /></main>;
}
