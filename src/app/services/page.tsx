import Link from "next/link";
import { ArrowRightIcon, CheckIcon, CameraIcon, MessageSquareIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { ServiceIcon } from "@/components/site/service-icon";
import { ClientPlaceholder } from "@/components/site/placeholder";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/sections/cta-band";
import { Process } from "@/components/site/sections/process";
import { pageMeta } from "@/lib/seo";
import { services, smsHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Painting Services in Grand Junction, CO | Tommy V's Painting",
  description:
    "Interior and exterior house repaints in the Grand Junction area, plus cabinets, custom homes and new builds, remodels, decks, sheds, fences and small jobs. Free estimates.",
  path: "/services/",
  og: "services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="House painting services"
        intro="Interior and exterior repaints for the homes people live in, done to the standard we hold on custom homes and new builds. Cabinets, decks, sheds, fences and the small jobs in between too."
      />
      <nav aria-label="Services on this page" className="container-site -mt-8 mb-8">
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.key}>
              <a href={`#${s.key}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-background px-4 text-[15px] font-medium no-underline hover:bg-surface">
                <ServiceIcon name={s.key} className="size-4 text-accent-text" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {services.map((s, i) => (
        <section key={s.key} id={s.key} aria-labelledby={`${s.key}-title`} className={cn("section-y scroll-mt-28", i % 2 === 0 ? "bg-surface" : "bg-background")}>
          <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className={cn("flex flex-col gap-6", i % 2 === 1 && "lg:order-2")}>
              <span className={cn("flex size-16 items-center justify-center rounded-[var(--radius-card)]", i % 2 === 0 ? "bg-background text-accent-text shadow-soft" : "bg-surface text-accent-text")}>
                <ServiceIcon name={s.key} className="size-8" />
              </span>
              {s.tier === "focus" && (
                <span className="-mb-2 inline-flex w-fit rounded-full bg-primary px-3 py-1 font-heading text-[13px] font-semibold text-primary-foreground">
                  Our main focus
                </span>
              )}
              <h2 id={`${s.key}-title`} className="text-h2">
                {s.title}
              </h2>
              <p className="text-muted-foreground">{s.body}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary">
                      <CheckIcon aria-hidden="true" className="size-3.5 text-primary-foreground" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={`/estimate/?service=${s.key}`} className={buttonVariants({ className: "w-fit" })}>
                  Get an estimate
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </Link>
                <a href={smsHref(s.sms)} className={buttonVariants({ variant: "outline", className: "w-fit" })}>
                  <MessageSquareIcon aria-hidden="true" className="size-4" />
                  Text us about this
                </a>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <ClientPlaceholder className={cn("aspect-[4/3] rounded-[var(--radius-image)]", i % 2 === 0 && "bg-background")}>
                <CameraIcon aria-hidden="true" className="size-8 text-accent-text" />
                <span className="font-heading text-[17px] font-semibold text-foreground">{s.title}</span>
                <span>Photo from a real job</span>
              </ClientPlaceholder>
            </Reveal>
          </div>
        </section>
      ))}
      <Process />
      <CtaBand />
    </>
  );
}
