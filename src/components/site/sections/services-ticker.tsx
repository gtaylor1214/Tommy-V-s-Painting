import { RayMark } from "../sunburst";

const items = [
  "Interior repaints",
  "Exterior repaints",
  "Cabinets",
  "Trim and doors",
  "Stucco and siding",
  "Custom homes",
  "New builds",
  "Decks",
  "Sheds",
  "Fences",
  "Touch-ups",
];

export function ServicesTicker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-6 pe-6 font-heading text-[18px] font-semibold whitespace-nowrap text-foreground lg:text-[20px]">
          {t}
          <RayMark className="size-5" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What Tommy paints" className="marquee mt-3 overflow-hidden py-5 sm:mt-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
