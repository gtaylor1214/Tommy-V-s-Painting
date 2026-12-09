// Adapted from the 21st.dev "Feature Grid" component: two-column cards with icon, copy and arrow.
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { ServiceIcon } from "../service-icon";

export function ServicesGrid() {
  return (
    <section className="section-y" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Painting for every part of your home"
          intro="Most of our Boulder-area work is repainting homes people already live in. We also paint remodels, custom homes and new construction."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={(i % 2) * 80}>
              <Link
                href={`/services/#${s.key}`}
                className={cn(
                  "group flex h-full flex-col items-start gap-6 rounded-[var(--radius-card)] border bg-card p-6 no-underline shadow-soft sm:flex-row lg:p-8",
                  "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift",
                  i === 0 && "border-primary/60 bg-[linear-gradient(135deg,#FFFBE6_0%,#FFFFFF_55%)]",
                )}
              >
                <span
                  className={cn(
                    "flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-card)]",
                    i === 0 ? "bg-primary text-primary-foreground" : "bg-surface text-accent-text",
                  )}
                >
                  <ServiceIcon name={s.key} className="size-8" />
                </span>
                <span className="flex h-full flex-1 flex-col">
                  {i === 0 && (
                    <span className="mb-2 w-fit rounded-full bg-primary/30 px-3 py-0.5 font-heading text-[12px] leading-5 font-semibold text-foreground">
                      Our main service
                    </span>
                  )}
                  <span className="text-h3 text-foreground">{s.title}</span>
                  <span className="mt-2 text-muted-foreground">{s.short}</span>
                  <span className="mt-auto flex items-center gap-2 pt-4 font-heading text-[15px] font-semibold text-accent-text">
                    Learn more
                    <ArrowRightIcon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
