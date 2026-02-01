import {
  Home,
  Building2,
  Wrench,
  Search,
  AlertTriangle,
  Droplets,
  Shield,
  Award,
  Clock,
  Users,
  HardHat,
  Hammer,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  commercial: Building2,
  repair: Wrench,
  inspection: Search,
  emergency: AlertTriangle,
  gutters: Droplets,
  shield: Shield,
  award: Award,
  clock: Clock,
  users: Users,
  hardhat: HardHat,
  hammer: Hammer,
  kitchen: Home,
  bathroom: Droplets,
};

export function resolveIcon(key: string): LucideIcon {
  return iconMap[key] ?? Home;
}
