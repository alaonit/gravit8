"use client";

import { lessonTabs } from "@/data/LessonTabs";

export interface LessonTabsProps {
  tab: string;
  setTab: (tab: string) => void;
}

export function LessonTabs({ tab, setTab }: LessonTabsProps) {
  return (
    <div className="course-tabs" role="tablist" aria-label="Course resources">
      {lessonTabs.map((item) => (
        <button
          key={item}
          role="tab"
          aria-selected={tab === item}
          className={`course-tab${tab === item ? " course-tab-active" : ""}`}
          onClick={() => setTab(item)}
        >
          {item}
          {item === "Discussion" && <span className="tab-count">12</span>}
        </button>
      ))}
    </div>
  );
}
