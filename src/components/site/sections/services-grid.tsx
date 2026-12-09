import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { ServiceIcon } from "../service-icon";

export function ServicesGrid() {
  const focus = services.filter((s) => s.tier === "focus");
  const more = services.filter((s) => s.tier === "more");
  return (
    <section className="section-y" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeading
          id="services-title"
          title="Repaints are what we do best"
          intro="Most of Tommy's work is repainting homes that families already live in, inside and out. He also takes on custom homes, new builds, cabinets, decks, sheds and plenty of small jobs."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {focus.map((s, i) => (
            <Reveal key={s.key} delay={i * 100}>
              <Link
                href={`/services/#${s.key}`}
                className={cn(
                  "group relative flex h-full flex-col gap-6 overflow-hidden rounded-[var(--radius-image)] p-8 no-underline lg:p-10",
                  i === 0 ? "bg-foreground text-white" : "bg-primary text-primary-foreground",
                  "transition-transform duration-300 ease-out hover:-translate-y-1",
                )}
              >
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-full",
                    i === 0 ? "bg-white/10 text-primary" : "bg-foreground/10 text-foreground",
                  )}
                >
                  <ServiceIcon name={s.key} className="size-7" />
                </span>
                <span className="text-h2">{s.title}</span>
                <span className={cn("max-w-md text-[18px] leading-7", i === 0 ? "text-white/80" : "text-foreground/80")}>{s.short}</span>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[15px] leading-6">
                      <CheckIcon aria-hidden="true" className={cn("mt-1 size-4 shrink-0", i === 0 ? "text-primary" : "text-foreground")} strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-2 pt-2 font-heading text-[16px] font-semibold">
                  See how Tommy does it
                  <ArrowRightIcon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <Reveal>
            <h3 className="text-h3">Also on the list</h3>
            <p className="mt-2 text-muted-foreground">Bigger builds and smaller odd jobs. If it takes paint or stain, ask.</p>
          </Reveal>
          <ul className="divide-y border-y">
            {more.map((s, i) => (
              <Reveal as="li" key={s.key} delay={i * 50}>
                <Link
                  href={`/services/#${s.key}`}
                  className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 py-5 no-underline sm:grid-cols-[40px_240px_1fr_auto]"
                >
                  <ServiceIcon name={s.key} className="size-6 text-accent-text" />
                  <span className="font-heading text-[18px] font-semibold text-foreground">{s.title}</span>
                  <span className="col-span-2 col-start-2 row-start-2 text-[15px] leading-6 text-muted-foreground sm:col-span-1 sm:col-start-3 sm:row-start-1">
                    {s.short}
                  </span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="col-start-3 row-start-1 size-5 text-accent-text transition-transform duration-300 group-hover:translate-x-1 sm:col-start-4"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
