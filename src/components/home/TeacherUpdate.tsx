"use client";

import { Avatar } from "@/components/ui/Avatar";

export interface TeacherUpdateProps {
  initials: string;
  tone: string;
  name: string;
  title: string;
  course: string;
  detail: string;
  price: string;
  onOpenCourse: () => void;
}

export function TeacherUpdate({
  initials,
  tone,
  name,
  title,
  course,
  detail,
  price,
  onOpenCourse,
}: TeacherUpdateProps) {
  return (
    <a
      className="update-row"
      href="#course"
      onClick={(event) => {
        event.preventDefault();
        onOpenCourse();
      }}
    >
      <Avatar initials={initials} tone={tone} />
      <div className="update-main">
        <div className="update-name">
          {name}
          <span> · {detail}</span>
        </div>
        <strong>{title}</strong>
        <div className="update-course">{course}</div>
      </div>
      <span className={`price-pill${price === "Free" ? " price-free" : ""}`}>
        {price}
      </span>
    </a>
  );
}
