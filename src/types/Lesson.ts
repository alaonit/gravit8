export interface Lesson {
  title: string;
  length: string;
  state: "done" | "watching" | "locked";
}
