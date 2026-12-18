import { HiAcademicCap, HiMapPin, HiCalendarDays } from "react-icons/hi2";
import { education } from "../data/extra";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="ប្រវត្តិសិក្សា" subtitle="ការសិក្សារបស់ខ្ញុំ">
      <ol className="relative ml-5 border-l-2 border-line-strong">
        {education.map((e, i) => (
          <li key={e.school} className="relative mb-10 ml-8 last:mb-0">
            <span className="absolute top-5 left-[calc(-2rem-19px)] flex h-9 w-9 items-center justify-center rounded-full border-4 border-page bg-accent text-white shadow-lg shadow-sky-500/30 dark:text-slate-950">
              <HiAcademicCap size={18} />
            </span>

            <Reveal direction="left" delay={i * 150}>
              <div className="rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/10">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-strong">{e.school}</h3>
                  {e.current && (
                    <span className="rounded-full bg-sky-400/15 px-3 py-0.5 text-xs font-medium text-accent">
                      កំពុងសិក្សា
                    </span>
                  )}
                </div>
                <p className="mt-1 font-medium text-accent">{e.degree}</p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <HiCalendarDays size={16} /> {e.period}
                  </span>
                  {e.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <HiMapPin size={16} /> {e.location}
                    </span>
                  )}
                </div>

                {e.description && (
                  <p className="mt-3 text-sm leading-relaxed text-body">{e.description}</p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
