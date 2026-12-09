import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="40 40 380 380"
      className={cn("overflow-hidden rounded-[19%]", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g>
        <rect x="40" y="40" width="380" height="380" fill="#F5D42A" />
        <polygon points="230,250 40,40 40,140" fill="#F7C531" />
        <polygon points="230,250 150,40 205,40" fill="#1E88D1" />
        <polygon points="230,250 205,40 265,40" fill="#3FA9E0" />
        <polygon points="230,250 265,40 320,40" fill="#62C3E8" />
        <polygon points="230,250 320,40 380,40" fill="#2C9AD8" />
        <polygon points="230,250 380,40 420,40 420,95" fill="#E9389C" />
        <polygon points="230,250 420,95 420,190" fill="#C93BB8" />
        <polygon points="230,250 420,190 420,300" fill="#8E3BD0" />
        <polygon points="230,250 420,300 420,420 330,420" fill="#5B34C9" />
        <polygon points="230,250 330,420 230,420" fill="#3FA9E0" />
        <polygon points="230,250 230,420 130,420" fill="#1E88D1" />
        <polygon points="230,250 130,420 40,420 40,330" fill="#F7C531" />
      </g>
      <g
        transform="translate(230 235) rotate(-35) translate(-230 -235)"
        stroke="#1F3442"
        strokeWidth="11"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <rect x="212" y="88" width="36" height="96" rx="18" fill="#fff" />
        <circle cx="230" cy="110" r="6" fill="#1F3442" stroke="none" />
        <rect x="186" y="182" width="88" height="34" rx="6" fill="#fff" />
        <path
          d="M178 216 H282 V300 Q282 318 266 318 L246 300 L232 322 L214 300 L194 318 Q178 318 178 300 Z"
          fill="#fff"
        />
        <path d="M212 252 V292 M248 252 V286" fill="none" />
      </g>
    </svg>
  );
}

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex min-h-11 items-center gap-2 rounded-md", className)}
    >
      <LogoMark className="size-10 shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[20px] leading-6 font-bold tracking-tight",
            onDark ? "text-white" : "text-foreground",
          )}
        >
          Tommy V&apos;s
        </span>
        <span
          className={cn(
            "font-heading text-[11px] leading-4 font-semibold tracking-[0.32em]",
            onDark ? "text-white/80" : "text-muted-foreground",
          )}
        >
          PAINTING
        </span>
      </span>
    </Link>
  );
}

/** The four-color stripe from the logo. One of the few places magenta and purple appear. */
export function BrandStripe({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex gap-1", className)}>
      <span className="h-1 w-8 rounded-full bg-primary" />
      <span className="h-1 w-8 rounded-full bg-sky" />
      <span className="h-1 w-8 rounded-full bg-magenta" />
      <span className="h-1 w-8 rounded-full bg-purple" />
    </span>
  );
}
