export interface DiscussionPost {
  initials: string;
  tone: string;
  name: string;
  role: "teacher" | "student";
  time: string;
  content: string;
  codeLines?: { text: string; highlight?: boolean }[][];
  helpfulCount: number;
}
