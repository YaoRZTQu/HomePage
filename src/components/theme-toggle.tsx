"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function handleToggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme === "dark" || root.dataset.theme === "light"
        ? root.dataset.theme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="切换明暗主题"
      title="切换明暗主题"
      className="glass-button inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-soft hover:text-foreground"
    >
      <Sun className="theme-icon-sun size-4" />
      <Moon className="theme-icon-moon size-4" />
    </button>
  );
}
