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
          intro="Inside or out, big job or small, Tommy V's Painting handles every kind of residential painting in the Grand Junction area."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={(i % 3) * 80}>
              <Link
                href={`/services/#${s.key}`}
                className={cn(
                  "group flex h-full flex-col items-start gap-6 rounded-[var(--radius-card)] border bg-card p-6 no-underline shadow-soft lg:p-8",
                  "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift",
                )}
              >
                <span
                  className={cn(
                    "flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-card)]",
                    "bg-surface text-accent-text transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground",
                  )}
                >
                  <ServiceIcon name={s.key} className="size-8" />
                </span>
                <span className="flex h-full flex-1 flex-col">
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
