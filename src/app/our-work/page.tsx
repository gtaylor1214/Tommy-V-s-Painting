import { CameraIcon } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ClientPlaceholder } from "@/components/site/placeholder";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/sections/cta-band";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Painting Work in Grand Junction | Tommy V's Painting",
  description:
    "Before and after photos of interior and exterior painting, cabinets, decks and new homes painted by Tommy V's Painting in the Grand Junction, Colorado area.",
  path: "/our-work/",
  og: "our-work",
});

const projects = [
  "Exterior painting",
  "Interior painting",
  "Kitchen cabinets",
  "Deck and railings",
  "New construction interior",
  "Custom home exterior",
];

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Projects around Grand Junction"
        intro="A look at recent jobs, inside and out. Photos here are from real Tommy V's Painting projects."
      />
      <section className="pb-16 lg:pb-24" aria-label="Project gallery">
        <div className="container-site grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p} delay={(i % 3) * 80} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}>
              <figure className="flex h-full flex-col gap-3">
                <ClientPlaceholder className="aspect-[4/3] flex-1 rounded-[var(--radius-image)]">
                  <CameraIcon aria-hidden="true" className="size-8 text-accent-text" />
                  <span>Before and after photo</span>
                </ClientPlaceholder>
                <figcaption className="font-heading text-[17px] font-semibold">{p}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Picture your home here" />
    </>
  );
}
