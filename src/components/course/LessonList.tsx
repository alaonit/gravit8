"use client";

import { lessons } from "@/data/Lessons";
import { Icon } from "@/components/ui/Icon";

export type LessonListProps = Record<never, never>;

export function LessonList({}: LessonListProps) {
  return (
    <section className="panel lesson-panel">
      <div className="lesson-panel-heading">
        <div>
          <p className="eyebrow">COURSE CONTENT</p>
          <h3>Database Systems</h3>
        </div>
        <button className="icon-button" aria-label="Course options">
          <Icon name="more" />
        </button>
      </div>
      <div className="course-progress-summary">
        <span>8 of 12 lessons</span>
        <strong>68%</strong>
        <div className="progress-track">
          <span style={{ width: "68%" }} />
        </div>
      </div>
      <div className="module-title">
        MODULE 2 <span>· JOINS & RELATIONSHIPS</span>
      </div>
      <div className="lesson-list">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.title}
            className={`lesson-item lesson-${lesson.state}`}
            onClick={() =>
              lesson.state !== "locked" &&
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            <span className="lesson-state-icon">
              {lesson.state === "done" ? (
                <Icon name="check" size={14} />
              ) : lesson.state === "locked" ? (
                <Icon name="lock" size={14} />
              ) : (
                <Icon name="play" size={14} />
              )}
            </span>
            <span className="lesson-text">
              <strong>{lesson.title}</strong>
              <small>
                {lesson.state === "watching"
                  ? "NOW PLAYING"
                  : `Lesson ${index + 1}`}
              </small>
            </span>
            <span className="lesson-length">{lesson.length}</span>
          </button>
        ))}
      </div>
      <button className="module-toggle">
        MODULE 3 <span>· AGGREGATIONS</span>
        <Icon name="chevron" size={15} />
      </button>
    </section>
  );
}
