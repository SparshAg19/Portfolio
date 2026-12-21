"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {
      // The current page can still change theme when storage is disabled.
    }
  }
  return (
    <button className="theme" onClick={toggle} aria-label="Toggle color theme">
      <Moon size={19} /><Sun size={19} />
    </button>
  );
}
