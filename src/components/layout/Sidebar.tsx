"use client";

import { navigationItems } from "@/data/NavigationItems";
import { tracks } from "@/data/Tracks";
import type { AppScreen } from "@/types/AppScreen";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export interface SidebarProps {
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;
}

export function Sidebar({ screen, setScreen }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a
        className="brand"
        href="#home"
        onClick={() => setScreen("home")}
        aria-label="UTG Learn home"
      >
        <span className="brand-mark">u</span>
        <span className="brand-name">
          utg<span>learn</span>
        </span>
      </a>

      <div className="sidebar-label">LEARNING</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map((item) => {
          const active =
            item.screen === screen &&
            (item.label === "Home" || item.label === "Courses");
          return (
            <a
              key={item.label}
              className={`nav-item${active ? " nav-active" : ""}`}
              href={
                item.href ?? `#${item.screen === "home" ? "home" : "course"}`
              }
              onClick={() => item.screen && setScreen(item.screen)}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.label === "Live" && <span className="nav-live-dot" />}
            </a>
          );
        })}
        <a className="nav-item" href="#schedule">
          <Icon name="bell" size={18} />
          <span>Notifications</span>
          <span className="nav-count">3</span>
        </a>
      </nav>

      <div className="sidebar-label tracks-label">YOUR TRACKS</div>
      <nav className="track-nav" aria-label="Learning tracks">
        {tracks.map((track) => (
          <a href="#continue" className="track-link" key={track.name}>
            <span className={`track-dot dot-${track.color}`} />
            {track.name}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-card">
          <Avatar initials="FA" tone="orange" />
          <div className="user-meta">
            <strong>Fatou A.</strong>
            <span>Student account</span>
          </div>
          <button
            className="icon-button user-more"
            aria-label="Account options"
          >
            <Icon name="more" />
          </button>
        </div>
        <div className="sidebar-footnote">
          <span className="gambia-flag" aria-hidden="true" /> Made for learners
          in The Gambia
        </div>
      </div>
    </aside>
  );
}
