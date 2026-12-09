import { BrushIcon, FenceIcon, HomeIcon, HousePlusIcon, PaintRollerIcon, PaintbrushIcon } from "lucide-react";
import type { ServiceKey } from "@/lib/site";

const icons = {
  interior: PaintRollerIcon,
  exterior: HomeIcon,
  cabinets: BrushIcon,
  "decks-fences": FenceIcon,
  remodels: PaintbrushIcon,
  "new-construction": HousePlusIcon,
} satisfies Record<ServiceKey, unknown>;

export function ServiceIcon({ name, className }: { name: ServiceKey; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
