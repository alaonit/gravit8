"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export interface LiveCardProps {
  onOpenCourse: () => void;
}

export function LiveCard({ onOpenCourse }: LiveCardProps) {
  return (
    <section className="live-card" id="live-now" aria-labelledby="live-title">
      <div className="live-copy">
        <div className="live-eyebrow">
          <span className="live-indicator" /> LIVE NOW{" "}
          <span className="live-viewers">· 24 watching</span>
        </div>
        <p className="live-course">
          DATABASE SYSTEMS <span>·</span> WEEK 04
        </p>
        <h2 id="live-title">SQL joins, the way exams ask them</h2>
        <div className="live-teacher">
          <Avatar initials="LJ" tone="teal" small />
          <span>Lamin Jallow</span>
          <span className="live-separator">·</span>
          <span>University of The Gambia</span>
        </div>
        <div className="live-actions">
          <button className="button button-light" onClick={onOpenCourse}>
            Join live <Icon name="arrow" size={16} />
          </button>
          <a href="#community" className="live-community-link">
            Course community <Icon name="chevron" size={15} />
          </a>
        </div>
      </div>
      <div className="live-art" aria-hidden="true">
        <div className="live-art-top">
          <span>student_records.sql</span>
          <span>SQL</span>
        </div>
        <pre>
          <span className="code-purple">SELECT</span> s.name, c.title{"\n"}
          <span className="code-purple">FROM</span> students s{"\n"}
          <span className="code-purple">JOIN</span> enrollments e{"\n"}{" "}
          <span className="code-purple">ON</span> s.id = e.student_id{"\n"}
          <span className="code-purple">JOIN</span> courses c{"\n"}{" "}
          <span className="code-purple">ON</span> c.id = e.course_id;
        </pre>
        <span className="art-cursor" />
      </div>
      <span className="live-corner-tag">
        <Icon name="play" size={13} /> LIVE CLASS
      </span>
    </section>
  );
}
