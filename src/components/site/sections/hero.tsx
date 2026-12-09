import Link from "next/link";
import { ArrowRightIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site, smsHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-foreground text-white lg:rounded-[36px]">
        <picture>
          <source
            type="image/webp"
            srcSet="/images/hero-house-768.webp 768w, /images/hero-house-1280.webp 1280w, /images/hero-house-1920.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/images/hero-house-1280.webp"
            alt="A two-story house with dark blue siding, white trim and a covered front porch on a sunny day"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover object-[70%_50%]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(17,30,40,0.35)_0%,rgba(17,30,40,0.55)_45%,rgba(17,30,40,0.9)_100%)] lg:bg-[linear-gradient(90deg,rgba(17,30,40,0.92)_0%,rgba(17,30,40,0.72)_42%,rgba(17,30,40,0.1)_75%)]"
        />

        <div className="container-site flex min-h-[600px] flex-col justify-end pt-32 pb-12 lg:min-h-[min(760px,86vh)] lg:justify-center lg:py-24">
          <div className="flex max-w-[640px] flex-col gap-6">
            <p className="hero-in inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-small font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Grand Junction house painting
            </p>
            <h1 className="hero-in text-display text-white" style={{ animationDelay: "90ms" }}>
              Your house, repainted{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">the right way</span>
                <span aria-hidden="true" className="hero-underline absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-primary/80 lg:bottom-2 lg:h-4" />
              </span>
              .
            </h1>
            <p className="hero-in max-w-lg text-[19px] leading-[30px] text-white/85" style={{ animationDelay: "180ms" }}>
              Interior and exterior repaints for Grand Junction homes, from a local, owner-run crew. Careful prep, clean lines and a tidy house at the end of
              every day. Custom homes, cabinets, decks and sheds too.
            </p>
            <div className="hero-in flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: "270ms" }}>
              <Link href="/estimate/" className={buttonVariants({ size: "lg" })}>
                Get a free estimate
                <ArrowRightIcon aria-hidden="true" className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
              </Link>
              <a
                href={site.phoneHref}
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/40 bg-white/5 text-white hover:bg-white/15 hover:text-white")}
              >
                <PhoneIcon aria-hidden="true" />
                Call {site.phoneDisplay}
              </a>
            </div>
            <a
              href={smsHref()}
              className="hero-in group inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-[16px] font-medium text-white no-underline"
              style={{ animationDelay: "360ms" }}
            >
              <MessageSquareIcon aria-hidden="true" className="size-5 text-primary" />
              <span>
                Prefer texting? <span className="underline underline-offset-4 group-hover:no-underline">Text us a few photos</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
