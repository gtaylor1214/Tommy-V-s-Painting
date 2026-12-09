import Link from "next/link";
import { ArrowRightIcon, CameraIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ClientPlaceholder } from "../placeholder";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const tiles = ["Exterior painting", "Interior painting", "Cabinets"];

export function WorkPreview() {
  return (
    <section className="section-y" aria-labelledby="work-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="work-title"
            eyebrow="Our work"
            title="Recent projects"
            intro="Before and after photos from real Tommy V's jobs around Grand Junction."
          />
          <Link href="/our-work/" className={buttonVariants({ variant: "outline" })}>
            See all work
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <Reveal key={t} delay={i * 80}>
              <ClientPlaceholder className="aspect-[4/3] rounded-[var(--radius-image)]">
                <CameraIcon aria-hidden="true" className="size-8 text-accent-text" />
                <span className="font-heading text-[17px] font-semibold text-foreground">{t}</span>
                <span>Before and after photo</span>
              </ClientPlaceholder>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
