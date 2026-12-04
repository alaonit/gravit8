"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export interface TeacherCardProps {
  followed: boolean;
  setFollowed: (value: boolean) => void;
  notifications: boolean;
  setNotifications: (value: boolean) => void;
}

export function TeacherCard({
  followed,
  setFollowed,
  notifications,
  setNotifications,
}: TeacherCardProps) {
  return (
    <section className="panel teacher-panel">
      <p className="eyebrow">YOUR TEACHER</p>
      <div className="teacher-profile">
        <Avatar initials="LJ" tone="teal" />
        <div>
          <h3>Lamin Jallow</h3>
          <span>Database Systems · UTG</span>
        </div>
      </div>
      <p className="teacher-bio">
        Making databases click, one practical example at a time.
      </p>
      <div className="teacher-actions">
        <button
          className={`button follow-button${followed ? " is-following" : ""}`}
          onClick={() => setFollowed(!followed)}
        >
          {followed ? (
            <>
              <Icon name="check" size={15} /> Following
            </>
          ) : (
            "Follow teacher"
          )}
        </button>
        <button
          className={`icon-button notify-toggle${notifications ? " notify-on" : ""}`}
          onClick={() => setNotifications(!notifications)}
          aria-label={`${notifications ? "Turn off" : "Turn on"} teacher notifications`}
          title="Teacher notifications"
        >
          <Icon name="bell" size={17} />
        </button>
      </div>
    </section>
  );
}
