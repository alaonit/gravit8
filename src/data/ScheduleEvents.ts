import type { ScheduleEvent } from "@/types/ScheduleEvent";

export const scheduleEvents: ScheduleEvent[] = [
  {
    time: "10:30",
    title: "Intro to database design",
    description: "Live with Lamin Jallow",
    duration: "45 min",
    live: true,
  },
  {
    time: "14:00",
    title: "Excel formulas: a practical guide",
    description: "Lesson · 22 min",
    duration: "Today",
    secondary: true,
  },
];
