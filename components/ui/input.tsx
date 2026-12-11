import * as React from "react";
import { cn } from "@/lib/utils";
const base = "w-full rounded-lg border-2 border-input bg-background px-3 py-2 text-foreground";
export const Input = ({ className, ...p }: React.ComponentProps<"input">) => <input className={cn(base, className)} {...p} />;
export const Textarea = ({ className, ...p }: React.ComponentProps<"textarea">) => <textarea className={cn(base, "min-h-24", className)} {...p} />;
