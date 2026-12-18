import { useEffect, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { profile } from "../data/profile";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "អំពីខ្ញុំ" },
  { href: "#education", label: "ប្រវត្តិសិក្សា" },
  { href: "#skills", label: "ជំនាញ" },
  { href: "#projects", label: "គម្រោង" },
  { href: "#videos", label: "វីដេអូ" },
  { href: "#gallery", label: "រូបភាព" },
  { href: "#contact", label: "ទំនាក់ទំនង" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // បន្លិចតំណដែលត្រូវនឹងផ្នែកដែលកំពុងមើល
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="animate-slide-down fixed inset-x-0 top-0 z-50 border-b border-line bg-page/80 backdrop-blur"
      style={{ animationDelay: "1.5s" }}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#home" className="text-lg font-bold text-strong">
          {profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`group relative text-sm transition ${
                  active === l.href ? "text-strong" : "text-body hover:text-strong"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 rounded bg-accent transition-all duration-300 ${
                    active === l.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="text-body lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <HiXMark size={26} /> : <HiBars3 size={26} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-page px-6 py-3 lg:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block py-2 hover:text-strong ${
                  active === l.href ? "text-accent" : "text-body"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
