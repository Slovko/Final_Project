import { IconBolt, IconBus, IconDots, IconHeart, IconHome, IconMusic, IconSchool, IconShoppingCart } from "@tabler/icons-react";

const iconByName = {
  basket: IconShoppingCart, home: IconHome, bolt: IconBolt, bus: IconBus, heart: IconHeart, school: IconSchool, music: IconMusic, dots: IconDots,
};

export function categoryIcon(name: string | undefined) {
  return iconByName[name as keyof typeof iconByName] || IconDots;
}
