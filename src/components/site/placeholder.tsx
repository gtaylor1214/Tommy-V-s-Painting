import { cn } from "@/lib/utils";

/** A clearly marked spot for content the client still needs to provide. */
export function ClientPlaceholder({
  children,
  className,
  label = "Client to provide",
}: {
  children?: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-accent/40 bg-surface p-6 text-center text-small text-muted-foreground",
        className,
      )}
    >
      {children}
      <span className="rounded-full bg-background px-3 py-1 font-heading text-[12px] leading-4 font-semibold tracking-wide text-accent-text">
        [{label}]
      </span>
    </div>
  );
}
