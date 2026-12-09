import { cn } from "@/lib/utils";

const RAY_COLORS = ["#F5D42A", "#3FA9E0", "#F7C531", "#1E88D1", "#F5D42A", "#62C3E8"];

function rayPolygons(cx: number, cy: number, r: number, count: number, start: number, end: number) {
  const out: string[] = [];
  const step = (end - start) / count;
  for (let i = 0; i < count; i++) {
    const a1 = ((start + i * step) * Math.PI) / 180;
    const a2 = ((start + (i + 1) * step) * Math.PI) / 180;
    const p1 = `${(cx + r * Math.cos(a1)).toFixed(1)},${(cy + r * Math.sin(a1)).toFixed(1)}`;
    const p2 = `${(cx + r * Math.cos(a2)).toFixed(1)},${(cy + r * Math.sin(a2)).toFixed(1)}`;
    out.push(`${cx},${cy} ${p1} ${p2}`);
  }
  return out;
}

function raySectors(cx: number, cy: number, r: number, count: number, start: number, end: number, gap = 0) {
  const out: string[] = [];
  const step = (end - start) / count;
  for (let i = 0; i < count; i++) {
    const a1 = ((start + i * step + gap / 2) * Math.PI) / 180;
    const a2 = ((start + (i + 1) * step - gap / 2) * Math.PI) / 180;
    const x1 = (cx + r * Math.cos(a1)).toFixed(2);
    const y1 = (cy + r * Math.sin(a1)).toFixed(2);
    const x2 = (cx + r * Math.cos(a2)).toFixed(2);
    const y2 = (cy + r * Math.sin(a2)).toFixed(2);
    out.push(`M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}Z`);
  }
  return out;
}

/** Half sunburst rising from the bottom edge: the logo's rays as a repeatable accent. */
export function Sunburst({
  className,
  colors = RAY_COLORS,
  rays = 12,
  opacity = 1,
  fill = false,
}: {
  className?: string;
  colors?: string[];
  rays?: number;
  opacity?: number;
  /** Fill the whole box (for backgrounds) instead of drawing a neat half circle. */
  fill?: boolean;
}) {
  const sectors = raySectors(100, 100, fill ? 160 : 100, rays, 180, 360);
  return (
    <svg viewBox="0 0 200 100" className={cn("block", className)} aria-hidden="true" preserveAspectRatio={fill ? "xMidYMax slice" : "xMidYMax meet"}>
      <g opacity={opacity}>
        {sectors.map((d, i) => (
          <path key={i} d={d} fill={colors[i % colors.length]} />
        ))}
      </g>
    </svg>
  );
}

/** Small ray fan used beside eyebrows and headings. */
export function RayMark({ className }: { className?: string }) {
  const sectors = raySectors(12, 20, 18, 5, 190, 350, 6);
  const colors = ["#F5D42A", "#3FA9E0", "#E9389C", "#5B34C9", "#1E88D1"];
  return (
    <svg viewBox="0 0 24 24" className={cn("inline-block", className)} aria-hidden="true">
      {sectors.map((d, i) => (
        <path key={i} d={d} fill={colors[i]} />
      ))}
    </svg>
  );
}

export { rayPolygons };
