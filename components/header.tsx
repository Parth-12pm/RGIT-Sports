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

/** Floating pill navigation. It sits between the side rails with a soft shadow, so the page behind it runs unbroken. */
export function Header({ name, logo, nav }: { name: string; logo: string; nav: { label: string; href: string }[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const links = nav.map((l, i) => (
    <Link key={i} href={l.href || "#"} onClick={() => setOpen(false)} aria-current={path === l.href ? "page" : undefined}
      className={cn("rounded-full px-4 py-1.5 font-semibold hover:bg-muted", path === l.href && "bg-primary text-primary-foreground hover:bg-primary")}>{l.label}</Link>
  ));
  return (
    <header className="pointer-events-none sticky top-3 z-40 px-3 pt-3 xl:px-16">
      <div className="pointer-events-auto mx-auto max-w-6xl 2xl:max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-foreground/80 bg-background/80 shadow-[0_14px_34px_-10px_rgb(42_16_51/.45)] backdrop-blur-md">
          <div className="flex h-14 items-center justify-between gap-2 px-3 sm:h-16 sm:px-5">
            <Link href="/" className="flex min-w-0 items-center gap-2 font-display text-[15px] leading-tight min-[360px]:text-base sm:text-xl">
              {logo && <Image src={logo} alt="" width={44} height={44} className="size-9 shrink-0 rounded-full bg-white p-0.5 sm:size-11" />}<span className="truncate">{name}</span>
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-1 md:flex">{links}</nav>
            <div className="flex shrink-0">
              <ThemeToggle />
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
            </div>
          </div>
          {open && <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-foreground/20 px-3 py-3 md:hidden">{links}</nav>}
          <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </header>
  );
}
