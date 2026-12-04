"use client";

import { useState, type ReactNode } from "react";

type IconName =
  | "home"
  | "book"
  | "play"
  | "users"
  | "message"
  | "bell"
  | "search"
  | "sun"
  | "moon"
  | "arrow"
  | "clock"
  | "calendar"
  | "chevron"
  | "check"
  | "lock"
  | "file"
  | "send"
  | "more"
  | "spark";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h7" /></>,
    play: <><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2z" /><path d="m19 14 1 2.5 2 .5-2 .8-1 2.2-.8-2.2-2.2-.8 2.2-.5z" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

const tracks = [
  { name: "Software Engineering", color: "violet" },
  { name: "Programming", color: "blue" },
  { name: "Database Systems", color: "teal" },
  { name: "Cybersecurity", color: "red" },
  { name: "Microsoft Excel", color: "green" },
  { name: "Artificial Intelligence", color: "amber" },
];

const lessons = [
  { title: "What is a relational database?", length: "12:04", state: "done" },
  { title: "SQL joins, the way exams ask them", length: "18:32", state: "watching" },
  { title: "Filtering and sorting results", length: "14:18", state: "locked" },
  { title: "Grouping data with aggregate functions", length: "21:06", state: "locked" },
  { title: "Practice: build a student report", length: "16:42", state: "locked" },
];

function Avatar({ initials, tone = "blue", small = false }: { initials: string; tone?: string; small?: boolean }) {
  return <span className={`avatar avatar-${tone}${small ? " avatar-small" : ""}`} aria-hidden="true">{initials}</span>;
}

function Sidebar({
  screen,
  setScreen,
}: {
  screen: "home" | "course";
  setScreen: (screen: "home" | "course") => void;
}) {
  const nav = [
    { label: "Home", icon: "home" as const, screen: "home" as const },
    { label: "Courses", icon: "book" as const, screen: "course" as const },
    { label: "Live", icon: "play" as const, href: "#live-now" },
    { label: "Following", icon: "users" as const, href: "#new-following" },
    { label: "Community", icon: "message" as const, screen: "course" as const },
  ];

  return (
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={() => setScreen("home")} aria-label="UTG Learn home">
        <span className="brand-mark">u</span>
        <span className="brand-name">utg<span>learn</span></span>
      </a>

      <div className="sidebar-label">LEARNING</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {nav.map((item) => {
          const active = item.screen === screen && (item.label === "Home" || item.label === "Courses");
          return (
            <a
              key={item.label}
              className={`nav-item${active ? " nav-active" : ""}`}
              href={item.href ?? `#${item.screen === "home" ? "home" : "course"}`}
              onClick={() => item.screen && setScreen(item.screen)}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.label === "Live" && <span className="nav-live-dot" />}
            </a>
          );
        })}
        <a className="nav-item" href="#schedule">
          <Icon name="bell" size={18} /><span>Notifications</span><span className="nav-count">3</span>
        </a>
      </nav>

      <div className="sidebar-label tracks-label">YOUR TRACKS</div>
      <nav className="track-nav" aria-label="Learning tracks">
        {tracks.map((track) => (
          <a href="#continue" className="track-link" key={track.name}>
            <span className={`track-dot dot-${track.color}`} />{track.name}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-card">
          <Avatar initials="FA" tone="orange" />
          <div className="user-meta"><strong>Fatou A.</strong><span>Student account</span></div>
          <button className="icon-button user-more" aria-label="Account options"><Icon name="more" /></button>
        </div>
        <div className="sidebar-footnote"><span className="gambia-flag" aria-hidden="true" /> Made for learners in The Gambia</div>
      </div>
    </aside>
  );
}

function Topbar({ onToggleTheme, dark }: { onToggleTheme: () => void; dark: boolean }) {
  return (
    <header className="topbar">
      <label className="search-field">
        <Icon name="search" size={18} />
        <input type="search" placeholder="Search courses, lessons, teachers..." aria-label="Search courses, lessons, and teachers" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions">
        <button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
          <Icon name={dark ? "sun" : "moon"} size={18} />
        </button>
        <button className="icon-button notification-button" aria-label="Notifications, 3 unread">
          <Icon name="bell" size={18} /><span className="notification-dot" />
        </button>
        <span className="topbar-divider" />
        <Avatar initials="FA" tone="orange" small />
      </div>
    </header>
  );
}

function LiveCard({ onOpenCourse }: { onOpenCourse: () => void }) {
  return (
    <section className="live-card" id="live-now" aria-labelledby="live-title">
      <div className="live-copy">
        <div className="live-eyebrow"><span className="live-indicator" /> LIVE NOW <span className="live-viewers">· 24 watching</span></div>
        <p className="live-course">DATABASE SYSTEMS <span>·</span> WEEK 04</p>
        <h2 id="live-title">SQL joins, the way exams ask them</h2>
        <div className="live-teacher"><Avatar initials="LJ" tone="teal" small /><span>Lamin Jallow</span><span className="live-separator">·</span><span>University of The Gambia</span></div>
        <div className="live-actions">
          <button className="button button-light" onClick={onOpenCourse}>Join live <Icon name="arrow" size={16} /></button>
          <a href="#community" className="live-community-link">Course community <Icon name="chevron" size={15} /></a>
        </div>
      </div>
      <div className="live-art" aria-hidden="true">
        <div className="live-art-top"><span>student_records.sql</span><span>SQL</span></div>
        <pre><span className="code-purple">SELECT</span> s.name, c.title{"\n"}<span className="code-purple">FROM</span> students s{"\n"}<span className="code-purple">JOIN</span> enrollments e{"\n"}  <span className="code-purple">ON</span> s.id = e.student_id{"\n"}<span className="code-purple">JOIN</span> courses c{"\n"}  <span className="code-purple">ON</span> c.id = e.course_id;</pre>
        <span className="art-cursor" />
      </div>
      <span className="live-corner-tag"><Icon name="play" size={13} /> LIVE CLASS</span>
    </section>
  );
}

function ProgressCard({ tone, label, title, teacher, progress, lessons: lessonCount, onOpenCourse }: {
  tone: string; label: string; title: string; teacher: string; progress: number; lessons: string; onOpenCourse: () => void;
}) {
  return (
    <a className="progress-card" href="#course" onClick={(event) => { event.preventDefault(); onOpenCourse(); }}>
      <div className={`course-art course-art-${tone}`}>
        <div className="art-label">{label}</div>
        <div className="art-shape">{tone === "database" ? <span>SELECT<br /><b>learners</b><br />FROM utg</span> : <Icon name="spark" size={26} />}</div>
      </div>
      <div className="progress-info">
        <div className="card-overline">{lessons} lessons</div>
        <h3>{title}</h3>
        <p>{teacher}</p>
        <div className="progress-row"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><strong>{progress}%</strong></div>
      </div>
    </a>
  );
}

function TeacherUpdate({ initials, tone, name, title, course, detail, price, onOpenCourse }: {
  initials: string; tone: string; name: string; title: string; course: string; detail: string; price: string; onOpenCourse: () => void;
}) {
  return (
    <a className="update-row" href="#course" onClick={(event) => { event.preventDefault(); onOpenCourse(); }}>
      <Avatar initials={initials} tone={tone} />
      <div className="update-main">
        <div className="update-name">{name}<span> · {detail}</span></div>
        <strong>{title}</strong>
        <div className="update-course">{course}</div>
      </div>
      <span className={`price-pill${price === "Free" ? " price-free" : ""}`}>{price}</span>
    </a>
  );
}

function ScheduleCard() {
  return (
    <section className="panel schedule-panel" id="schedule">
      <div className="section-heading compact-heading"><div><p className="eyebrow">YOUR PLAN</p><h2>This week</h2></div><button className="text-button">Full calendar <Icon name="arrow" size={15} /></button></div>
      <div className="week-strip" aria-label="Week of September 16">
        {[["M", "16"], ["T", "17"], ["W", "18"], ["T", "19"], ["F", "20"], ["S", "21"], ["S", "22"]].map(([day, date], index) => (
          <div className={`week-day${index === 2 ? " week-day-active" : ""}${index === 4 ? " week-day-has-event" : ""}`} key={`${day}${date}`}><span>{day}</span><strong>{date}</strong></div>
        ))}
      </div>
      <div className="schedule-event">
        <span className="event-time">10:30</span><span className="event-rule" />
        <div className="event-details"><strong>Intro to database design</strong><span><span className="event-live-dot" /> Live with Lamin Jallow</span></div>
        <span className="event-duration">45 min</span>
      </div>
      <div className="schedule-event schedule-event-secondary">
        <span className="event-time">14:00</span><span className="event-rule" />
        <div className="event-details"><strong>Excel formulas: a practical guide</strong><span>Lesson · 22 min</span></div>
        <span className="event-duration">Today</span>
      </div>
      <a href="#course" className="schedule-link">See all upcoming sessions <Icon name="arrow" size={15} /></a>
    </section>
  );
}

function HomeScreen({ onOpenCourse }: { onOpenCourse: () => void }) {
  return (
    <main className="page-content home-content" id="home">
      <div className="welcome-row">
        <div><p className="eyebrow">WEDNESDAY, SEPTEMBER 18, 2024</p><h1>Good morning, Fatou <span className="wave-mark">✳</span></h1><p className="welcome-subtitle">A little progress each day adds up to big results.</p></div>
        <button className="streak-card"><span className="streak-icon"><Icon name="spark" size={18} /></span><span><strong>4 day streak</strong><small>You&apos;re building a habit</small></span><Icon name="chevron" size={17} /></button>
      </div>

      <div className="home-layout">
        <div className="home-main-column">
          <LiveCard onOpenCourse={onOpenCourse} />

          <section className="content-section" id="continue">
            <div className="section-heading"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Continue learning</h2></div><a href="#course" className="text-button" onClick={onOpenCourse}>All courses <Icon name="arrow" size={15} /></a></div>
            <div className="progress-grid">
              <ProgressCard tone="database" label="DATA / 04" title="Database Systems" teacher="Lamin Jallow" progress={68} lessons="8" onOpenCourse={onOpenCourse} />
              <ProgressCard tone="excel" label="PRODUCTIVITY / 02" title="Excel for real work" teacher="Mariama Sowe" progress={32} lessons="12" onOpenCourse={onOpenCourse} />
            </div>
          </section>

          <section className="content-section" id="new-following">
            <div className="section-heading"><div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>New from teachers you follow</h2></div><a href="#following" className="text-button">See all <Icon name="arrow" size={15} /></a></div>
            <div className="updates-panel panel">
              <TeacherUpdate initials="MS" tone="purple" name="Mariama Sowe" detail="2 hours ago" title="XLOOKUP without the headache" course="Microsoft Excel · Lesson" price="Free" onOpenCourse={onOpenCourse} />
              <TeacherUpdate initials="EJ" tone="green" name="Ebrima Jobe" detail="Yesterday" title="Build your first responsive page" course="Web Development · 24 min" price="D 75" onOpenCourse={onOpenCourse} />
              <TeacherUpdate initials="NJ" tone="orange" name="Ndey Jatta" detail="Sep 16" title="How to spot a phishing email" course="Cybersecurity · 16 min" price="Free" onOpenCourse={onOpenCourse} />
            </div>
          </section>
        </div>

        <div className="home-side-column"><ScheduleCard />
          <section className="tip-card"><div className="tip-icon"><Icon name="spark" size={18} /></div><div><span className="eyebrow">A QUICK TIP</span><p>Save a lesson for later by tapping the bookmark on any course video.</p><a href="#course" onClick={onOpenCourse}>Explore your courses <Icon name="arrow" size={14} /></a></div></section>
          <div className="community-callout"><div className="community-avatars"><Avatar initials="LJ" tone="teal" small /><Avatar initials="MS" tone="purple" small /><Avatar initials="FA" tone="orange" small /></div><div><strong>Learning is better together</strong><span>Join a course community and learn with your peers.</span></div><button aria-label="Explore course communities" onClick={onOpenCourse}><Icon name="arrow" size={16} /></button></div>
        </div>
      </div>
    </main>
  );
}

function LessonTabs({ tab, setTab }: { tab: string; setTab: (tab: string) => void }) {
  return (
    <div className="course-tabs" role="tablist" aria-label="Course resources">
      {["Discussion", "Notes", "Files"].map((item) => <button key={item} role="tab" aria-selected={tab === item} className={`course-tab${tab === item ? " course-tab-active" : ""}`} onClick={() => setTab(item)}>{item}{item === "Discussion" && <span className="tab-count">12</span>}</button>)}
    </div>
  );
}

function DiscussionPanel() {
  return (
    <div className="discussion-content" id="community">
      <div className="post-composer"><Avatar initials="FA" tone="orange" /><div className="composer-field"><input placeholder="Ask a question or share a tip..." aria-label="Write a community post" /><button className="icon-button send-button" aria-label="Post to community"><Icon name="send" size={17} /></button></div></div>
      <article className="community-post">
        <Avatar initials="LJ" tone="teal" />
        <div className="post-body"><div className="post-byline"><strong>Lamin Jallow</strong><span className="role-badge teacher-badge">TEACHER</span><span className="post-time">· 2 hours ago</span><button className="icon-button post-more" aria-label="More post options"><Icon name="more" /></button></div>
          <p>When you&apos;re joining three tables, start with the one that has the clearest relationship to your question. It makes the whole query easier to reason about.</p>
          <div className="post-code"><code><span>SELECT</span> students.name, courses.title<br /><span>FROM</span> students<br /><span>JOIN</span> enrollments <span>ON</span> students.id = enrollments.student_id;</code></div>
          <div className="post-actions"><button>♡ <span>8 helpful</span></button><button>Reply</button><button>Save</button></div>
        </div>
      </article>
      <article className="community-post">
        <Avatar initials="BS" tone="blue" />
        <div className="post-body"><div className="post-byline"><strong>Bakary Sanneh</strong><span className="role-badge student-badge">STUDENT</span><span className="post-time">· 5 hours ago</span><button className="icon-button post-more" aria-label="More post options"><Icon name="more" /></button></div>
          <p>Does the order of the JOINs matter if I&apos;m using INNER JOIN for all of them? I tried the practice question and got the same results both ways.</p>
          <div className="post-actions"><button>♡ <span>3 helpful</span></button><button>Reply</button><button>Save</button></div>
        </div>
      </article>
      <article className="community-post">
        <Avatar initials="LJ" tone="teal" />
        <div className="post-body"><div className="post-byline"><strong>Lamin Jallow</strong><span className="role-badge teacher-badge">TEACHER</span><span className="post-time">· Yesterday</span><button className="icon-button post-more" aria-label="More post options"><Icon name="more" /></button></div>
          <p>For INNER JOIN, the order won&apos;t change the result. Focus on the ON condition — that&apos;s what tells SQL how the tables connect.</p>
          <div className="post-actions"><button>♡ <span>6 helpful</span></button><button>Reply</button><button>Save</button></div>
        </div>
      </article>
      <button className="load-more">Load more discussion</button>
    </div>
  );
}

function CourseSidebar({ followed, setFollowed, notifications, setNotifications, selectedPayment, setSelectedPayment }: {
  followed: boolean; setFollowed: (value: boolean) => void; notifications: boolean; setNotifications: (value: boolean) => void; selectedPayment: string; setSelectedPayment: (value: string) => void;
}) {
  return (
    <aside className="course-sidebar">
      <section className="panel teacher-panel">
        <p className="eyebrow">YOUR TEACHER</p>
        <div className="teacher-profile"><Avatar initials="LJ" tone="teal" /><div><h3>Lamin Jallow</h3><span>Database Systems · UTG</span></div></div>
        <p className="teacher-bio">Making databases click, one practical example at a time.</p>
        <div className="teacher-actions"><button className={`button follow-button${followed ? " is-following" : ""}`} onClick={() => setFollowed(!followed)}>{followed ? <><Icon name="check" size={15} /> Following</> : "Follow teacher"}</button><button className={`icon-button notify-toggle${notifications ? " notify-on" : ""}`} onClick={() => setNotifications(!notifications)} aria-label={`${notifications ? "Turn off" : "Turn on"} teacher notifications`} title="Teacher notifications"><Icon name="bell" size={17} /></button></div>
      </section>

      <section className="panel lesson-panel">
        <div className="lesson-panel-heading"><div><p className="eyebrow">COURSE CONTENT</p><h3>Database Systems</h3></div><button className="icon-button" aria-label="Course options"><Icon name="more" /></button></div>
        <div className="course-progress-summary"><span>8 of 12 lessons</span><strong>68%</strong><div className="progress-track"><span style={{ width: "68%" }} /></div></div>
        <div className="module-title">MODULE 2 <span>· JOINS & RELATIONSHIPS</span></div>
        <div className="lesson-list">{lessons.map((lesson, index) => (
          <button key={lesson.title} className={`lesson-item lesson-${lesson.state}`} onClick={() => lesson.state !== "locked" && window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="lesson-state-icon">{lesson.state === "done" ? <Icon name="check" size={14} /> : lesson.state === "locked" ? <Icon name="lock" size={14} /> : <Icon name="play" size={14} />}</span>
            <span className="lesson-text"><strong>{lesson.title}</strong><small>{lesson.state === "watching" ? "NOW PLAYING" : `Lesson ${index + 1}`}</small></span>
            <span className="lesson-length">{lesson.length}</span>
          </button>
        ))}</div>
        <button className="module-toggle">MODULE 3 <span>· AGGREGATIONS</span><Icon name="chevron" size={15} /></button>
      </section>

      <section className="panel payment-panel">
        <div className="payment-title"><div><p className="eyebrow">UNLOCK THE FULL COURSE</p><h3>Keep learning</h3></div><span className="price-tag">D 250</span></div>
        <p className="payment-description">Get all 12 lessons, downloadable files and lifetime access.</p>
        <button className="button wave-button" onClick={() => setSelectedPayment(selectedPayment === "Wave" ? "" : "Wave")}><span className="wave-mark-small">W</span> Pay with Wave <Icon name="arrow" size={16} /></button>
        <div className="payment-methods"><span>Also accepted</span>{["Afrimoney", "QMoney", "Card"].map((method) => <button className={selectedPayment === method ? "method-selected" : ""} key={method} onClick={() => setSelectedPayment(method)}>{method}</button>)}</div>
        {selectedPayment && <p className="payment-feedback" role="status">{selectedPayment} selected. Checkout will open securely.</p>}
        <p className="secure-note"><Icon name="lock" size={12} /> Secure payment · Prices in Gambian dalasi</p>
      </section>
    </aside>
  );
}

function CourseScreen({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState("Discussion");
  const [followed, setFollowed] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState("");

  return (
    <main className="page-content course-content" id="course">
      <div className="breadcrumb"><button onClick={onBack}>Courses</button><Icon name="chevron" size={14} /><span>Database Systems</span><Icon name="chevron" size={14} /><strong>SQL joins</strong></div>
      <div className="course-layout">
        <div className="course-main-column">
          <section className="video-player" aria-label="Lesson video preview">
            <div className="video-topline"><span>DATABASE SYSTEMS</span><span>LESSON 09 / 12</span></div>
            <div className="video-code-window"><div className="video-code-title"><span className="window-dots"><i /><i /><i /></span><span>joins_practice.sql</span></div><pre><span className="code-purple">SELECT</span> students.name, courses.title{"\n"}<span className="code-purple">FROM</span> students{"\n"}<span className="code-purple">INNER JOIN</span> enrollments{"\n"}  <span className="code-purple">ON</span> students.id = enrollments.student_id{"\n"}<span className="code-purple">INNER JOIN</span> courses{"\n"}  <span className="code-purple">ON</span> enrollments.course_id = courses.id;</pre></div>
            <button className="video-play-button" aria-label="Play lesson preview"><Icon name="play" size={23} /></button>
            <div className="video-controls"><span className="video-time">00:00 <span>/ 18:32</span></span><span className="video-control-track"><i /></span><button aria-label="Video options"><Icon name="more" /></button></div>
            <span className="video-low-data">LOW DATA READY</span>
          </section>
          <div className="lesson-heading"><div><p className="eyebrow">MODULE 2 · JOINS & RELATIONSHIPS</p><h1>SQL joins, the way exams ask them</h1><p className="lesson-subtitle"><Avatar initials="LJ" tone="teal" small /> Lamin Jallow <span>·</span> Updated Sep 12, 2024 <span>·</span> 18 min</p></div><button className="icon-button save-lesson" aria-label="Save lesson"><Icon name="file" size={18} /></button></div>
          <LessonTabs tab={tab} setTab={setTab} />
          {tab === "Discussion" ? <DiscussionPanel /> : tab === "Notes" ? <div className="resource-empty"><Icon name="file" size={22} /><h3>Your lesson notes</h3><p>Keep your key takeaways here. Your notes are private to you.</p><textarea aria-label="Write private lesson notes" placeholder="Write a note about this lesson..." /></div> : <div className="file-list"><a href="#slides"><span className="file-icon"><Icon name="file" /></span><span><strong>SQL joins — lesson slides</strong><small>PDF · 1.8 MB</small></span><Icon name="arrow" size={16} /></a><a href="#practice"><span className="file-icon"><Icon name="file" /></span><span><strong>Practice dataset: UTG enrollments</strong><small>CSV · 240 KB</small></span><Icon name="arrow" size={16} /></a></div>}
        </div>
        <CourseSidebar followed={followed} setFollowed={setFollowed} notifications={notifications} setNotifications={setNotifications} selectedPayment={selectedPayment} setSelectedPayment={setSelectedPayment} />
      </div>
    </main>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<"home" | "course">("home");
  const [dark, setDark] = useState(true);

  return (
    <div className={`app-shell ${dark ? "theme-dark" : "theme-light"}`}>
      <Sidebar screen={screen} setScreen={setScreen} />
      <div className="app-main">
        <Topbar dark={dark} onToggleTheme={() => setDark(!dark)} />
        {screen === "home" ? <HomeScreen onOpenCourse={() => setScreen("course")} /> : <CourseScreen onBack={() => setScreen("home")} />}
      </div>
    </div>
  );
}
