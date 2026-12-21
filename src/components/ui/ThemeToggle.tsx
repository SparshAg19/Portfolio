import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  return (
    <button id="theme" className="icon" aria-label="Toggle color theme" title="Switch between day and night">
      <Sun size={17} /><Moon size={17} />
    </button>
  );
}
