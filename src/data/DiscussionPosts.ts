import type { DiscussionPost } from "@/types/DiscussionPost";

export const discussionPosts: DiscussionPost[] = [
  {
    initials: "LJ",
    tone: "teal",
    name: "Lamin Jallow",
    role: "teacher",
    time: "2 hours ago",
    content:
      "When you're joining three tables, start with the one that has the clearest relationship to your question. It makes the whole query easier to reason about.",
    codeLines: [
      [
        { text: "SELECT", highlight: true },
        { text: " students.name, courses.title" },
      ],
      [
        { text: "FROM", highlight: true },
        { text: " students" },
      ],
      [
        { text: "JOIN", highlight: true },
        { text: " enrollments " },
        { text: "ON", highlight: true },
        { text: " students.id = enrollments.student_id;" },
      ],
    ],
    helpfulCount: 8,
  },
  {
    initials: "BS",
    tone: "blue",
    name: "Bakary Sanneh",
    role: "student",
    time: "5 hours ago",
    content:
      "Does the order of the JOINs matter if I'm using INNER JOIN for all of them? I tried the practice question and got the same results both ways.",
    helpfulCount: 3,
  },
  {
    initials: "LJ",
    tone: "teal",
    name: "Lamin Jallow",
    role: "teacher",
    time: "Yesterday",
    content:
      "For INNER JOIN, the order won't change the result. Focus on the ON condition — that's what tells SQL how the tables connect.",
    helpfulCount: 6,
  },
];
