import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };
export default function NotFound() {
  return <main className="jaali flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center"><h1 className="text-5xl text-primary">Out of bounds!</h1><p>This page does not exist.</p><Link href="/" className="underline">Back to the home page</Link></main>;
}
