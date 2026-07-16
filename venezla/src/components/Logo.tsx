/** Wordmark for vene.zla. Pure type so it scales crisply everywhere. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-2xl font-bold tracking-tight text-ink ${className}`}>
      vene<span className="text-brand">.</span>zla
    </span>
  );
}
