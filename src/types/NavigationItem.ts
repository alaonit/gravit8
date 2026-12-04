import type { AppScreen } from "@/types/AppScreen";
import type { IconName } from "@/types/IconName";

export interface NavigationItem {
  label: string;
  icon: IconName;
  screen?: AppScreen;
  href?: string;
}
