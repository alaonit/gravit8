"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export interface TopbarProps {
  onToggleTheme: () => void;
  dark: boolean;
}

export function Topbar({ onToggleTheme, dark }: TopbarProps) {
  return (
    <header className="topbar">
      <label className="search-field">
        <Icon name="search" size={18} />
        <input
          type="search"
          placeholder="Search courses, lessons, teachers..."
          aria-label="Search courses, lessons, and teachers"
        />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions">
        <button
          className="icon-button theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
        >
          <Icon name={dark ? "sun" : "moon"} size={18} />
        </button>
        <button
          className="icon-button notification-button"
          aria-label="Notifications, 3 unread"
        >
          <Icon name="bell" size={18} />
          <span className="notification-dot" />
        </button>
        <span className="topbar-divider" />
        <Avatar initials="FA" tone="orange" small />
      </div>
    </header>
  );
}
