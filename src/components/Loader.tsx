import { useEffect, useState } from "react";
import { profile } from "../data/profile";

/** រយៈពេល loader (ms) — Hero ប្រើវាដើម្បីចាប់ផ្តើម animation បន្ទាប់ពី loader បាត់ */
export const LOADER_MS = 1600;

export default function Loader() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hide"), LOADER_MS - 400);
    const t2 = setTimeout(() => setPhase("gone"), LOADER_MS + 300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-page transition-all duration-700 ${
        phase === "hide" ? "pointer-events-none -translate-y-full opacity-0" : ""
      }`}
    >
      <div className="relative mb-6 h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-line" />
        <div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-sky-400 border-r-cyan-400"
          style={{ animation: "spin-slow 0.9s linear infinite" }}
        />
      </div>

      <p className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-2xl font-bold text-transparent">
        {profile.name.split(" ")[0]}
      </p>

      <div className="mt-5 h-1 w-48 overflow-hidden rounded bg-line">
        <div
          className="h-full rounded bg-gradient-to-r from-accent to-accent2"
          style={{ animation: `load-bar ${LOADER_MS - 300}ms ease-in-out forwards` }}
        />
      </div>
    </div>
  );
}
