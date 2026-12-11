"use client";
import { ThemeProvider as Provider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./ui/button";

export const ThemeProvider = ({ children }: { children: ReactNode }) => <Provider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</Provider>;
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <Sun className="hidden size-5 dark:block" /><Moon className="size-5 dark:hidden" />
    </Button>
  );
}
