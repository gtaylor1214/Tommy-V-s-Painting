import { BrushIcon, FenceIcon, HomeIcon, HousePlusIcon, PaintRollerIcon, PaintbrushIcon, WrenchIcon } from "lucide-react";
import type { ServiceKey } from "@/lib/site";

const icons = {
  interior: PaintRollerIcon,
  exterior: HomeIcon,
  cabinets: BrushIcon,
  "new-construction": HousePlusIcon,
  remodels: PaintbrushIcon,
  "decks-fences": FenceIcon,
  "small-jobs": WrenchIcon,
} satisfies Record<ServiceKey, unknown>;

export function ServiceIcon({ name, className }: { name: ServiceKey; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
