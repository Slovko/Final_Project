import { IconBolt, IconBus, IconDots, IconHeart, IconHome, IconMusic, IconSchool, IconShoppingCart } from "@tabler/icons-react";
import type { CategoryIcon } from "@/lib/types";

const iconByName = {
  basket: IconShoppingCart, home: IconHome, bolt: IconBolt, bus: IconBus, heart: IconHeart, school: IconSchool, music: IconMusic,
} satisfies Record<CategoryIcon, typeof IconDots>;

export function categoryIcon(name: CategoryIcon | undefined) {
  return (name && iconByName[name]) || IconDots;
}
