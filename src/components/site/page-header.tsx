import { RayMark, Sunburst } from "./sunburst";

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24">
      <Sunburst
        className="pointer-events-none absolute -right-24 bottom-0 hidden h-[360px] w-[720px] md:block"
        colors={["#FCEFA8", "#E3F2FB", "#FFF6C9", "#D4EBF8"]}
        rays={14}
      />
      <div className="container-site relative">
        <div className="flex max-w-2xl flex-col gap-4">
          {eyebrow && (
            <p className="eyebrow inline-flex items-center gap-2">
              <RayMark className="size-5" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-display">{title}</h1>
          {intro && <div className="max-w-xl text-[19px] leading-[30px] text-muted-foreground">{intro}</div>}
        </div>
      </div>
    </section>
  );
}
