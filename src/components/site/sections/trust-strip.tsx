import { HandshakeIcon, HomeIcon, MapPinIcon, PaintRollerIcon } from "lucide-react";
import { Reveal } from "../reveal";

const items = [
  { icon: HandshakeIcon, title: "You deal with Tommy", body: "The owner quotes it, paints it and answers the phone." },
  { icon: PaintRollerIcon, title: "Prep comes first", body: "Floors covered, holes patched, edges cut by hand." },
  { icon: HomeIcon, title: "Repaints are the focus", body: "Homes people live in, treated that way." },
  { icon: MapPinIcon, title: "Local to the valley", body: "Based in Grand Junction, serving the surrounding area." },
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
