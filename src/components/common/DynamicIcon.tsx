import {
  Cloud,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  UtensilsCrossed,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Smartphone,
  Layers,
  Cpu,
  Cloud,
  ShieldCheck,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
  Landmark,
  Rocket,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function DynamicIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const Component = ICON_MAP[name as IconName] ?? Globe;
  return <Component className={className} aria-hidden="true" />;
}
