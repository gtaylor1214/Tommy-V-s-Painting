import { HandshakeIcon, HomeIcon, MapPinIcon, PaintRollerIcon } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "../reveal";

const items = [
  { icon: HandshakeIcon, title: "Work with the owner", body: "Tommy handles your project himself." },
  { icon: PaintRollerIcon, title: "Careful prep", body: "Your home protected, surfaces patched, clean edges." },
  { icon: HomeIcon, title: "Every kind of painting", body: "Homes, remodels and new builds." },
  { icon: MapPinIcon, title: "Local to Grand Junction", body: `Serving the ${site.region}.` },
];

export function TrustStrip() {
  return (
    <section aria-label="Why homeowners choose Tommy V's" className="border-y bg-surface">
      <div className="container-site py-8 lg:py-12">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 60} className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-accent-text shadow-soft">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <span className="flex flex-col">
                <span className="font-heading text-[17px] leading-6 font-semibold">{title}</span>
                <span className="text-small text-muted-foreground">{body}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
