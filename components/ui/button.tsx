import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:-translate-y-0.5",
      accent: "bg-accent text-accent-foreground hover:-translate-y-0.5",
      outline: "border-2 border-input bg-card text-foreground hover:bg-muted",
      ghost: "hover:bg-muted",
      destructive: "border-2 border-destructive text-destructive hover:bg-muted",
    },
    size: { default: "h-11 px-6", sm: "h-8 px-3 text-sm", lg: "h-13 px-8 text-lg", icon: "size-10" },
  },
  defaultVariants: { variant: "default", size: "default" },
});
export function Button({ className, variant, size, asChild, ...props }: React.ComponentProps<"button"> & VariantProps<typeof variants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(variants({ variant, size }), className)} {...props} />;
}
