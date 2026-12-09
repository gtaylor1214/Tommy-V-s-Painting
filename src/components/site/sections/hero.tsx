// Layout adapted from the 21st.dev "Hero with image, text and two buttons" component.
import Link from "next/link";
import { ArrowRightIcon, CameraIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site, smsHref } from "@/lib/site";
import { HeroIllustration } from "../hero-illustration";
import { BrandStripe } from "../logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div className="container-site">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border bg-surface px-4 py-2 text-small font-medium text-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary ring-4 ring-primary/30" />
              Serving homeowners in the {site.region}
            </p>
            <h1 className="text-display max-w-xl">
              Grand Junction house painting,{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">inside and out</span>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-primary/70 lg:bottom-2 lg:h-4" />
              </span>
              .
            </h1>
            <p className="max-w-lg text-[19px] leading-[30px] text-muted-foreground">
              Interior, exterior, cabinets, decks, remodels and new homes. Every kind of painting, done with careful prep and clean lines. You work with
              Tommy directly, from your first call to the final coat.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/estimate/" className={buttonVariants({ size: "lg" })}>
                Get a free estimate
                <ArrowRightIcon aria-hidden="true" className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
              </Link>
              <a href={site.phoneHref} className={buttonVariants({ size: "lg", variant: "outline" })}>
                <PhoneIcon aria-hidden="true" />
                Call {site.phoneDisplay}
              </a>
            </div>
            <a
              href={smsHref()}
              className="group inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-[16px] font-medium text-foreground no-underline"
            >
              <MessageSquareIcon aria-hidden="true" className="size-5 text-accent-text" />
              <span>
                Prefer texting? <span className="text-accent-text underline underline-offset-4 group-hover:no-underline">Text us photos of your project</span>
              </span>
            </a>
            <BrandStripe className="mt-2" />
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[var(--radius-image)] shadow-lift">
              <HeroIllustration className="block h-auto w-full" />
            </div>
            {/* Slot for a real job photo once Tommy sends them */}
            <div className="absolute -bottom-8 left-4 w-[46%] max-w-[240px] rotate-[-3deg] rounded-[var(--radius-card)] bg-background p-2 shadow-lift sm:left-8">
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-[12px] border-2 border-dashed border-accent/40 bg-surface p-2 text-center">
                <CameraIcon aria-hidden="true" className="size-6 text-accent-text" />
                <span className="text-[12px] leading-4 font-medium text-muted-foreground">Real job photo</span>
                <span className="font-heading text-[11px] leading-4 font-semibold text-accent-text">[Client to provide]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
