import { Brain, Circle, Eye, Hourglass, Keyboard, MousePointerClick, Target, Zap, type LucideIcon } from "lucide-react";
import type { TestSlug } from "@/lib/tests";

/** Signal colour and icon that identify each test everywhere it appears. */
export const TEST_STYLE: Record<TestSlug, { color: string; icon: LucideIcon }> = {
  "reflexes": { color: "#FF5A4E", icon: Zap },
  "typing": { color: "#FFD23F", icon: Keyboard },
  "aim-trainer": { color: "#35D08A", icon: MousePointerClick },
  "color-memory": { color: "#B58CFF", icon: Brain },
  "time-perception": { color: "#5CC8FF", icon: Hourglass },
  "peripheral-vision": { color: "#FF9F45", icon: Target },
  "circle-memory": { color: "#F47EC0", icon: Circle },
  "color-vision": { color: "#7BE0D6", icon: Eye },
};
