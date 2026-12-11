"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { sportsConfetti } from "./confetti";

export function CtaButton({ href, label, variant }: { href: string; label: string; variant?: ComponentProps<typeof Button>["variant"] }) {
  const router = useRouter();
  function celebrate(e: MouseEvent) {
    sportsConfetti({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    if (!href.startsWith("/") || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setTimeout(() => router.push(href), 450);
  }
  return <Button asChild size="lg" variant={variant}><Link href={href || "#"} onClick={celebrate}>{label}</Link></Button>;
}
