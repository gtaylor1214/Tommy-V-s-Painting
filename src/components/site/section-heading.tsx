import { cn } from "@/lib/utils";
import { RayMark } from "./sunburst";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow && (
        <p className="eyebrow inline-flex items-center gap-2">
          <RayMark className="size-5" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={Tag === "h1" ? "text-h1" : "text-h2"}>
        {title}
      </Tag>
      {intro && <div className="text-body text-muted-foreground">{intro}</div>}
    </div>
  );
}
