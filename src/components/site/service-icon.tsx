import { FenceIcon, HousePlusIcon, PaintRollerIcon, PaintbrushIcon } from "lucide-react";
import type { ServiceKey } from "@/lib/site";

const icons = {
  repaints: PaintRollerIcon,
  remodel: PaintbrushIcon,
  "new-construction": HousePlusIcon,
  "sheds-decks": FenceIcon,
} satisfies Record<ServiceKey, unknown>;

export function ServiceIcon({ name, className }: { name: ServiceKey; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
