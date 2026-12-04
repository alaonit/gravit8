export interface ScheduleEvent {
  time: string;
  title: string;
  description: string;
  duration: string;
  secondary?: boolean;
  live?: boolean;
}
