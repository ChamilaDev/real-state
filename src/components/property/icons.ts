import {
  Bath,
  BedDouble,
  Car,
  FileText,
  Globe,
  GraduationCap,
  Leaf,
  ShieldCheck,
  Sun,
  TrainFront,
  TreeDeciduous,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/property";

/** Content icon names (features, nearby places) → lucide icons. */
export const propertyIcons: Record<IconName, LucideIcon> = {
  pool: Waves,
  tree: TreeDeciduous,
  sun: Sun,
  globe: Globe,
  file: FileText,
  leaf: Leaf,
  shield: ShieldCheck,
  car: Car,
  school: GraduationCap,
  train: TrainFront,
  bath: Bath,
  bed: BedDouble,
};
