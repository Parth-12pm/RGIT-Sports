export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
      <div className="bounce-ball size-12 rounded-full bg-primary" />
      <div aria-hidden className="h-2 w-16 rounded-full bg-foreground/15" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
