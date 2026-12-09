import Link from "next/link";
import { ArrowRightIcon, UserIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { ClientPlaceholder } from "../placeholder";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { Sunburst } from "../sunburst";

export function AboutPreview() {
  return (
    <section className="section-y bg-surface" aria-labelledby="about-title">
      <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <Sunburst className="absolute -top-16 left-1/2 h-32 w-64 -translate-x-1/2" rays={10} />
          <ClientPlaceholder className="relative aspect-[4/5] max-h-[520px] rounded-[var(--radius-image)] bg-background">
            <UserIcon aria-hidden="true" className="size-10 text-accent-text" />
            <span className="font-heading text-[17px] font-semibold text-foreground">Photo of Tommy</span>
            <span>On a job or with the truck</span>
          </ClientPlaceholder>
        </Reveal>
        <Reveal delay={80} className="flex flex-col gap-6">
          <SectionHeading
            id="about-title"
            eyebrow="About Tommy"
            title="A painter you deal with directly"
            intro={
              <>
                <p>
                  Tommy V&apos;s Painting is owned and run by {site.owner}. Tommy paints new homes for builders, and he
                  brings that same builder-grade standard to homeowners: repaints, remodels and the projects you&apos;ve
                  been putting off.
                </p>
                <p className="mt-4">
                  When you call, you talk to Tommy. He looks at your project, gives you the estimate, and does the work.
                </p>
              </>
            }
          />
          <Link href="/about/" className={buttonVariants({ variant: "outline", className: "w-fit" })}>
            More about Tommy
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
