import Image from "next/image";
import { cn } from "@/lib/utils";

/** Shows the uploaded image, or (when `slot` is given) a labelled placeholder saying which photo belongs here. */
export function Photo({ src, alt, className = "", slot, position = "center" }: { src: string; alt: string; className?: string; slot?: string; position?: "center" | "top" }) {
  if (src) return <span className={cn("relative block overflow-hidden", className)}><Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 400px" className={position === "top" ? "object-cover object-[50%_15%]" : "object-cover"} /></span>;
  if (!slot) return null;
  return (
    <span role="img" aria-label={`Photo placeholder: ${slot}`} className={cn("jaali flex flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border-2 border-dashed border-input bg-muted/70 p-3 text-center", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-7 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h5l2-3h10l2 3h5v15H4z" /><circle cx="16" cy="17" r="4.5" /></svg>
      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Photo placeholder</span>
      <span className="text-sm leading-snug text-foreground/80">{slot}</span>
    </span>
  );
}
