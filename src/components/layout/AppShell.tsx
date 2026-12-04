"use client";

import { useState } from "react";
import { CourseScreen } from "@/components/course/CourseScreen";
import { HomeScreen } from "@/components/home/HomeScreen";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import type { AppScreen } from "@/types/AppScreen";

export type AppShellProps = Record<never, never>;

export function AppShell({}: AppShellProps) {
  const [screen, setScreen] = useState<AppScreen>("home");
  const [dark, setDark] = useState(true);

  return (
    <div className={`app-shell ${dark ? "theme-dark" : "theme-light"}`}>
      <Sidebar screen={screen} setScreen={setScreen} />
      <div className="app-main">
        <Topbar dark={dark} onToggleTheme={() => setDark(!dark)} />
        {screen === "home" ? (
          <HomeScreen onOpenCourse={() => setScreen("course")} />
        ) : (
          <CourseScreen onBack={() => setScreen("home")} />
        )}
      </div>
    </div>
  );
}
