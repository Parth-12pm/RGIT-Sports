"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { sportsConfetti } from "./confetti";

export function CtaButton({ href, label, variant, className }: { href: string; label: string; className?: string; variant?: ComponentProps<typeof Button>["variant"] }) {
  const router = useRouter();
  function celebrate(e: MouseEvent) {
    sportsConfetti({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    if (!href.startsWith("/") || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setTimeout(() => router.push(href), 450);
  }
  return <Button asChild size="lg" variant={variant} className={`h-auto min-h-13 max-w-full whitespace-normal py-2 text-center ${className ?? ""}`}><Link href={href || "#"} onClick={celebrate}>{label}</Link></Button>;
}
