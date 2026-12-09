"use client";

// Adapted from the 21st.dev "NavBar" component (floating variant, animated link highlight),
// trimmed to this site's needs and restyled with the project tokens.
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { MenuIcon, PhoneIcon, XIcon, ArrowRightIcon, MessageSquareIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, site, smsForPath } from "@/lib/site";
import { Logo } from "./logo";

const EASE = [0.16, 1, 0.3, 1] as const;

export function NavBar() {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const menuId = React.useId();

  const active = navLinks.find((l) => pathname?.startsWith(l.href))?.href ?? null;
  const highlighted = hovered ?? active;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto max-w-[1200px] rounded-[var(--radius-card)] border bg-background/90 backdrop-blur-lg transition-shadow duration-300 supports-[backdrop-filter]:bg-background/75",
            scrolled ? "border-border shadow-lift" : "border-transparent shadow-soft",
          )}
        >
          <div className="flex h-16 items-center justify-between gap-4 ps-4 pe-2 md:h-[72px] md:ps-5 md:pe-3">
            <Logo />

            <div className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
              {navLinks.map((link) => {
                const isActive = link.href === active;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setHovered(link.href)}
                    onFocus={() => setHovered(link.href)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "relative inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium no-underline transition-colors",
                      isActive || hovered === link.href ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {highlighted === link.href && (
                      <motion.span
                        aria-hidden="true"
                        layoutId={`${menuId}-hl`}
                        transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                        className="absolute inset-0 rounded-full bg-surface"
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={site.phoneHref}
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden md:inline-flex")}
              >
                <PhoneIcon aria-hidden="true" className="size-4" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.phoneHref}
                aria-label={`Call ${site.phoneDisplay}`}
                className={cn(buttonVariants({ variant: "outline", size: "icon" }), "md:hidden")}
              >
                <PhoneIcon aria-hidden="true" className="size-5" />
              </a>
              <Link
                href="/estimate/"
                className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
              >
                Free estimate
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                />
              </Link>
              <button
                type="button"
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
                aria-expanded={open}
                aria-controls={`${menuId}-menu`}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <XIcon aria-hidden="true" className="size-6" /> : <MenuIcon aria-hidden="true" className="size-6" />}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={`${menuId}-menu`}
                key="menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="overflow-hidden lg:hidden"
              >
                <div className="flex flex-col gap-1 border-t px-4 pt-4 pb-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={link.href === active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-12 items-center rounded-[var(--radius-md)] px-4 font-heading text-[18px] font-semibold no-underline",
                        link.href === active ? "bg-surface text-foreground" : "text-foreground hover:bg-surface",
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    <Link href="/estimate/" className={buttonVariants()} onClick={() => setOpen(false)}>
                      Get a free estimate
                    </Link>
                    <a href={site.phoneHref} className={buttonVariants({ variant: "outline" })}>
                      <PhoneIcon aria-hidden="true" className="size-4" /> Call {site.phoneDisplay}
                    </a>
                    <a href={smsForPath(pathname)} className={buttonVariants({ variant: "outline" })}>
                      <MessageSquareIcon aria-hidden="true" className="size-4" /> Text us
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </MotionConfig>
  );
}
