import { socials } from "../data/profile";

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-card text-body transition duration-300 hover:-translate-y-1.5 hover:rotate-6 hover:scale-110 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 hover:shadow-lg hover:shadow-sky-500/40"
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
