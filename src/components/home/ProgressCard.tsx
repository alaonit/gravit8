"use client";

import { Icon } from "@/components/ui/Icon";

export interface ProgressCardProps {
  tone: string;
  label: string;
  title: string;
  teacher: string;
  progress: number;
  lessons: string;
  onOpenCourse: () => void;
}

export function ProgressCard({
  tone,
  label,
  title,
  teacher,
  progress,
  lessons,
  onOpenCourse,
}: ProgressCardProps) {
  return (
    <a
      className="progress-card"
      href="#course"
      onClick={(event) => {
        event.preventDefault();
        onOpenCourse();
      }}
    >
      <div className={`course-art course-art-${tone}`}>
        <div className="art-label">{label}</div>
        <div className="art-shape">
          {tone === "database" ? (
            <span>
              SELECT
              <br />
              <b>learners</b>
              <br />
              FROM utg
            </span>
          ) : (
            <Icon name="spark" size={26} />
          )}
        </div>
      </div>
      <div className="progress-info">
        <div className="card-overline">{lessons} lessons</div>
        <h3>{title}</h3>
        <p>{teacher}</p>
        <div className="progress-row">
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <strong>{progress}%</strong>
        </div>
      </div>
    </a>
  );
}
