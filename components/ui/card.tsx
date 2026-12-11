import * as React from "react";
import { cn } from "@/lib/utils";
export const Card = ({ className, ...p }: React.ComponentProps<"div">) => <div className={cn("rounded-[var(--radius)] border-2 bg-card p-6 text-card-foreground", className)} {...p} />;
export const Badge = ({ className, ...p }: React.ComponentProps<"span">) => <span className={cn("inline-block rounded-full bg-muted px-3 py-0.5 text-sm font-semibold", className)} {...p} />;
