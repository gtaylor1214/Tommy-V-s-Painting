import { HandshakeIcon, HomeIcon, PaintRollerIcon, UserIcon } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ClientPlaceholder } from "@/components/site/placeholder";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/sections/cta-band";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Tommy Vrielynck | Tommy V's Painting, Boulder",
  description:
    "Meet Tommy Vrielynck, owner of Tommy V's Painting. Builder-grade house painting for Boulder-area homeowners, and you deal with Tommy directly.",
  path: "/about/",
  og: "about",
});

const values = [
  {
    icon: HandshakeIcon,
    title: "You deal with Tommy",
    body: "No call center and no hand-offs. The person who gives you the estimate is the person who paints your home.",
  },
  {
    icon: HomeIcon,
    title: "Builder-grade standards",
    body: "Painting new homes for builders means working to a schedule and a high standard. Homeowners get the same care.",
  },
  {
    icon: PaintRollerIcon,
    title: "Prep comes first",
    body: "Good paint jobs start before the first coat: protecting your home, patching, caulking and clean edges.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Tommy" title="Meet Tommy V" intro={`Tommy V's Painting is owned and run by ${site.owner} in the ${site.region}.`} />
      <section className="pb-16 lg:pb-24">
        <div className="container-site grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <ClientPlaceholder className="aspect-[4/5] max-h-[560px] rounded-[var(--radius-image)]">
              <UserIcon aria-hidden="true" className="size-10 text-accent-text" />
              <span className="font-heading text-[17px] font-semibold text-foreground">Photo of Tommy</span>
            </ClientPlaceholder>
          </Reveal>
          <Reveal delay={80} className="flex flex-col gap-6">
            <h2 className="text-h2">Painting homes the way he&apos;d want his own painted</h2>
            <p className="text-muted-foreground">
              Much of Tommy&apos;s work has been painting new homes for builders. Now he&apos;s taking on more work directly for
              homeowners: repainting the homes people already live in, refreshing cabinets and doors, and finishing remodels.
            </p>
            <p className="text-muted-foreground">
              Homeowners get a painter who shows up, communicates clearly and treats their home with care. And because Tommy
              runs the business himself, you always know who to call.
            </p>
            <ClientPlaceholder className="items-start text-left" label="Client to provide: Tommy's story">
              <span>
                A few lines in Tommy&apos;s own words: how he got into painting, what he enjoys about it, and what sets his work
                apart.
              </span>
            </ClientPlaceholder>
          </Reveal>
        </div>
      </section>
      <section className="section-y bg-surface" aria-labelledby="values-title">
        <div className="container-site">
          <h2 id="values-title" className="text-h2">
            What you can expect
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-background p-6 shadow-soft lg:p-8">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-h3">{title}</h3>
                <p className="text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Let's talk about your project" />
    </>
  );
}
