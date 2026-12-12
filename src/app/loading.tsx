export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-4 py-24">
      <span className="flex gap-2" aria-hidden>
        <span className="size-3 animate-bounce rounded-full bg-ocean [animation-delay:-0.3s]" />
        <span className="size-3 animate-bounce rounded-full bg-nature [animation-delay:-0.15s]" />
        <span className="size-3 animate-bounce rounded-full bg-sunshine" />
        <span className="size-3 animate-bounce rounded-full bg-adventure [animation-delay:0.15s]" />
      </span>
      <span className="text-sm font-medium text-charcoal/70">Finding your next escape…</span>
    </div>
  );
}
