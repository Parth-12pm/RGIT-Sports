"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme";

export function Header({ name, logo, nav }: { name: string; logo: string; nav: { label: string; href: string }[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const links = nav.map((l, i) => (
    <Link key={i} href={l.href || "#"} onClick={() => setOpen(false)} aria-current={path === l.href ? "page" : undefined}
      className={cn("rounded-full px-4 py-1.5 font-semibold hover:bg-muted", path === l.href && "bg-primary text-primary-foreground hover:bg-primary")}>{l.label}</Link>
  ));
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <div className="truck-band" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg sm:text-xl">
          {logo && <Image src={logo} alt="" width={44} height={44} className="rounded-full bg-white p-0.5" />}{name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">{links}</nav>
        <div className="flex">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && <nav aria-label="Mobile" className="flex flex-col gap-1 border-t px-4 py-3 md:hidden">{links}</nav>}
      <motion.div aria-hidden className="h-1 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
