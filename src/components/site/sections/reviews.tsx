import { QuoteIcon } from "lucide-react";
import { ClientPlaceholder } from "../placeholder";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Reviews() {
  return (
    <section className="section-y" aria-labelledby="reviews-title">
      <div className="container-site">
        <SectionHeading
          id="reviews-title"
          eyebrow="Reviews"
          title="What homeowners say"
          intro="Real reviews from Tommy's customers will go here, quoted word for word with a link to the source."
          align="center"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 80}>
              <ClientPlaceholder className="h-full min-h-[220px] items-start text-left" label="Client to provide: review">
                <QuoteIcon aria-hidden="true" className="size-8 text-primary" />
                <span className="text-body text-muted-foreground">
                  Customer review {n}, copied exactly from Google or another review site, with the reviewer&apos;s first name.
                </span>
              </ClientPlaceholder>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
