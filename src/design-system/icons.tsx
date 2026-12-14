import type { SVGProps } from "react";
import { ArrowRight, Calendar, Check, ChevronDown, FileText, Globe, Home, MapPin, Plane, Route, ShieldCheck, type EpIcon } from "./embarpet-icons";

export type IconName = "arrow" | "calendar" | "check" | "chevron" | "document" | "home" | "location" | "plane" | "route" | "shield" | "world";

const icons: Record<IconName, EpIcon> = {
  arrow: ArrowRight,
  calendar: Calendar,
  check: Check,
  chevron: ChevronDown,
  document: FileText,
  home: Home,
  location: MapPin,
  plane: Plane,
  route: Route,
  shield: ShieldCheck,
  world: Globe,
};

export function Icon({ name, title, ...props }: { name: IconName; title?: string } & Omit<SVGProps<SVGSVGElement>, "ref">) {
  const Glyph = icons[name];
  return <Glyph title={title} {...props} />;
}
