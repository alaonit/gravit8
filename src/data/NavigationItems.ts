import type { NavigationItem } from "@/types/NavigationItem";

export const navigationItems: NavigationItem[] = [
  { label: "Home", icon: "home", screen: "home" },
  { label: "Courses", icon: "book", screen: "course" },
  { label: "Live", icon: "play", href: "#live-now" },
  { label: "Following", icon: "users", href: "#new-following" },
  { label: "Community", icon: "message", screen: "course" },
];
