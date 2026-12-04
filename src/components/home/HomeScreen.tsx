"use client";

import { courseProgress } from "@/data/CourseProgress";
import { teacherUpdates } from "@/data/TeacherUpdates";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { LiveCard } from "@/components/home/LiveCard";
import { ProgressCard } from "@/components/home/ProgressCard";
import { ScheduleCard } from "@/components/home/ScheduleCard";
import { TeacherUpdate } from "@/components/home/TeacherUpdate";

export interface HomeScreenProps {
  onOpenCourse: () => void;
}

export function HomeScreen({ onOpenCourse }: HomeScreenProps) {
  return (
    <main className="page-content home-content" id="home">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">FRIDAY, DECEMBER 4, 2026</p>
          <h1>
            Welcome back, Fatou <span className="wave-mark">✳</span>
          </h1>
          <p className="welcome-subtitle">
            A little progress each day adds up to big results.
          </p>
        </div>
        <button className="streak-card">
          <span className="streak-icon">
            <Icon name="spark" size={18} />
          </span>
          <span>
            <strong>4 day streak</strong>
            <small>You&apos;re building a habit</small>
          </span>
          <Icon name="chevron" size={17} />
        </button>
      </div>

      <div className="home-layout">
        <div className="home-main-column">
          <LiveCard onOpenCourse={onOpenCourse} />

          <section className="content-section" id="continue">
            <div className="section-heading">
              <div>
                <p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p>
                <h2>Continue learning</h2>
              </div>
              <a href="#course" className="text-button" onClick={onOpenCourse}>
                All courses <Icon name="arrow" size={15} />
              </a>
            </div>
            <div className="progress-grid">
              {courseProgress.map((course) => (
                <ProgressCard
                  {...course}
                  key={course.title}
                  onOpenCourse={onOpenCourse}
                />
              ))}
            </div>
          </section>

          <section className="content-section" id="new-following">
            <div className="section-heading">
              <div>
                <p className="eyebrow">HANDPICKED FOR YOU</p>
                <h2>New from teachers you follow</h2>
              </div>
              <a href="#following" className="text-button">
                See all <Icon name="arrow" size={15} />
              </a>
            </div>
            <div className="updates-panel panel">
              {teacherUpdates.map((update) => (
                <TeacherUpdate
                  {...update}
                  key={update.title}
                  onOpenCourse={onOpenCourse}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="home-side-column">
          <ScheduleCard />
          <section className="tip-card">
            <div className="tip-icon">
              <Icon name="spark" size={18} />
            </div>
            <div>
              <span className="eyebrow">A QUICK TIP</span>
              <p>
                Save a lesson for later by tapping the bookmark on any course
                video.
              </p>
              <a href="#course" onClick={onOpenCourse}>
                Explore your courses <Icon name="arrow" size={14} />
              </a>
            </div>
          </section>
          <div className="community-callout">
            <div className="community-avatars">
              <Avatar initials="LJ" tone="teal" small />
              <Avatar initials="MS" tone="purple" small />
              <Avatar initials="FA" tone="orange" small />
            </div>
            <div>
              <strong>Learning is better together</strong>
              <span>Join a course community and learn with your peers.</span>
            </div>
            <button
              aria-label="Explore course communities"
              onClick={onOpenCourse}
            >
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
