import { StarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

// SAMPLE TEXT ONLY. Swap each entry for a real review, quoted word for word, before launch.
const samples = [
  {
    quote:
      "Sample review: They repainted the whole outside of our house and the prep work was unreal. Every crack caulked, every loose bit scraped. Two summers later it still looks brand new.",
    name: "Sample Customer A",
    job: "Exterior repaint",
  },
  {
    quote: "Sample review: Three bedrooms and a hallway done in two days. Furniture back where it was and not a drop on the carpet.",
    name: "Sample Customer B",
    job: "Interior repaint",
  },
  {
    quote: "Sample review: They talked us out of a color that would have looked awful in our light. So glad we listened.",
    name: "Sample Customer C",
    job: "Interior repaint",
  },
  {
    quote: "Sample review: Our kitchen cabinets look like we bought new ones. Smooth, no brush marks, and they finished when they said they would.",
    name: "Sample Customer D",
    job: "Cabinet painting",
  },
  {
    quote: "Sample review: They painted our new build and we hired them again for the deck and shed. Easy to work with every time.",
    name: "Sample Customer E",
    job: "New build, deck and shed",
  },
];

function Stars() {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="size-4 fill-primary text-primary" />
      ))}
    </span>
  );
}

export function Reviews() {
  const [first, ...rest] = samples;
  return (
    <section className="section-y bg-surface" aria-labelledby="reviews-title">
      <div className="container-site">
        <SectionHeading
          id="reviews-title"
          title="What homeowners say"
          intro={
            <>
              <span className="mb-2 inline-flex rounded-full border-2 border-dashed border-accent/40 bg-background px-3 py-1 font-heading text-[13px] font-semibold text-accent-text">
                [Client to provide] Sample reviews shown until real ones are added
              </span>
            </>
          }
        />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <figure className="flex h-full flex-col justify-between gap-8 rounded-[var(--radius-image)] bg-foreground p-8 text-white lg:p-12">
              <Stars />
              <blockquote className="font-heading text-[26px] leading-[36px] font-semibold lg:text-[30px] lg:leading-[42px]">
                &ldquo;{first.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-col">
                <span className="font-semibold">{first.name}</span>
                <span className="text-small text-white/70">{first.job}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {rest.map((r, i) => (
              <Reveal key={r.name} delay={i * 70}>
                <figure className={cn("flex h-full flex-col gap-4 rounded-[var(--radius-card)] border bg-background p-6 shadow-soft")}>
                  <Stars />
                  <blockquote className="text-[16px] leading-[26px] text-foreground">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto flex flex-col">
                    <span className="font-heading text-[15px] font-semibold">{r.name}</span>
                    <span className="text-small text-muted-foreground">{r.job}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
