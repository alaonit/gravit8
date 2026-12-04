"use client";

import { useState } from "react";
import { courseFiles } from "@/data/CourseFiles";
import { CourseSidebar } from "@/components/course/CourseSidebar";
import { DiscussionPanel } from "@/components/course/DiscussionPanel";
import { LessonTabs } from "@/components/course/LessonTabs";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export interface CourseScreenProps {
  onBack: () => void;
}

export function CourseScreen({ onBack }: CourseScreenProps) {
  const [tab, setTab] = useState("Discussion");
  const [followed, setFollowed] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState("");

  return (
    <main className="page-content course-content" id="course">
      <div className="breadcrumb">
        <button onClick={onBack}>Courses</button>
        <Icon name="chevron" size={14} />
        <span>Database Systems</span>
        <Icon name="chevron" size={14} />
        <strong>SQL joins</strong>
      </div>
      <div className="course-layout">
        <div className="course-main-column">
          <section className="video-player" aria-label="Lesson video preview">
            <div className="video-topline">
              <span>DATABASE SYSTEMS</span>
              <span>LESSON 09 / 12</span>
            </div>
            <div className="video-code-window">
              <div className="video-code-title">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>joins_practice.sql</span>
              </div>
              <pre>
                <span className="code-purple">SELECT</span> students.name,
                courses.title{"\n"}
                <span className="code-purple">FROM</span> students{"\n"}
                <span className="code-purple">INNER JOIN</span> enrollments
                {"\n"} <span className="code-purple">ON</span> students.id =
                enrollments.student_id{"\n"}
                <span className="code-purple">INNER JOIN</span> courses{"\n"}{" "}
                <span className="code-purple">ON</span> enrollments.course_id =
                courses.id;
              </pre>
            </div>
            <button
              className="video-play-button"
              aria-label="Play lesson preview"
            >
              <Icon name="play" size={23} />
            </button>
            <div className="video-controls">
              <span className="video-time">
                00:00 <span>/ 18:32</span>
              </span>
              <span className="video-control-track">
                <i />
              </span>
              <button aria-label="Video options">
                <Icon name="more" />
              </button>
            </div>
            <span className="video-low-data">LOW DATA READY</span>
          </section>
          <div className="lesson-heading">
            <div>
              <p className="eyebrow">MODULE 2 · JOINS & RELATIONSHIPS</p>
              <h1>SQL joins, the way exams ask them</h1>
              <p className="lesson-subtitle">
                <Avatar initials="LJ" tone="teal" small /> Lamin Jallow{" "}
                <span>·</span> Updated Sep 12, 2024 <span>·</span> 18 min
              </p>
            </div>
            <button
              className="icon-button save-lesson"
              aria-label="Save lesson"
            >
              <Icon name="file" size={18} />
            </button>
          </div>
          <LessonTabs tab={tab} setTab={setTab} />
          {tab === "Discussion" ? (
            <DiscussionPanel />
          ) : tab === "Notes" ? (
            <div className="resource-empty">
              <Icon name="file" size={22} />
              <h3>Your lesson notes</h3>
              <p>
                Keep your key takeaways here. Your notes are private to you.
              </p>
              <textarea
                aria-label="Write private lesson notes"
                placeholder="Write a note about this lesson..."
              />
            </div>
          ) : (
            <div className="file-list">
              {courseFiles.map((file) => (
                <a href={file.href} key={file.href}>
                  <span className="file-icon">
                    <Icon name="file" />
                  </span>
                  <span>
                    <strong>{file.title}</strong>
                    <small>{file.format}</small>
                  </span>
                  <Icon name="arrow" size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
        <CourseSidebar
          followed={followed}
          setFollowed={setFollowed}
          notifications={notifications}
          setNotifications={setNotifications}
          selectedPayment={selectedPayment}
          setSelectedPayment={setSelectedPayment}
        />
      </div>
    </main>
  );
}
