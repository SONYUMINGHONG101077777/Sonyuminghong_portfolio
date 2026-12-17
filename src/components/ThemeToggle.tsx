import { useState } from "react";
import { HiMoon, HiSun } from "react-icons/hi2";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    const root = document.documentElement;
    const next = !dark;

    root.classList.add("theme-transition");
    root.classList.toggle("dark", next);
    window.setTimeout(() => root.classList.remove("theme-transition"), 400);

    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
    setDark(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "ប្តូរទៅពន្លឺ (Light)" : "ប្តូរទៅងងឹត (Dark)"}
      title={dark ? "Light mode" : "Dark mode"}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-card text-body transition duration-300 hover:scale-110 hover:border-accent hover:text-accent"
    >
      <HiSun
        size={20}
        className={`absolute transition-all duration-500 ${
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
      <HiMoon
        size={20}
        className={`absolute transition-all duration-500 ${
          dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}
