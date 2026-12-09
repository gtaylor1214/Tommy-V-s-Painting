// Adapted from the 21st.dev "How It Works Steps" component: numbered circles on a connector line.
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { processSteps } from "@/lib/site";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const dotColors = ["bg-primary", "bg-sky", "bg-primary", "bg-sky"];

export function Process() {
  return (
    <section className="section-y bg-surface" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="Four simple steps to a fresh coat"
          align="center"
        />
        <div className="relative mt-12">
        <div aria-hidden="true" className="absolute inset-x-[12.5%] top-8 hidden h-0.5 rounded-full bg-border lg:block" />
        <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="relative flex flex-col items-center gap-4 text-center">
              <span className="relative z-10 flex size-16 items-center justify-center rounded-full border-4 border-surface bg-background shadow-soft">
                <span aria-hidden="true" className={`absolute inset-2 rounded-full ${dotColors[i]} opacity-25`} />
                <span className="relative font-heading text-[20px] font-bold text-foreground">
                  <span className="sr-only">Step </span>
                  {i + 1}
                </span>
              </span>
              <h3 className="text-h3">{step.title}</h3>
              <p className="max-w-xs text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/estimate/" className={buttonVariants({ size: "lg" })}>
            Start with a free estimate
            <ArrowRightIcon aria-hidden="true" className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
