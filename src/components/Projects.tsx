import { FaGithub } from "react-icons/fa";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import { projects } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="គម្រោង" subtitle="ស្នាដៃមួយចំនួនរបស់ខ្ញុំ">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 150} className="h-full">
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-2 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-500/10">
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-strong">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-sky-400/10 px-3 py-1 text-xs font-medium text-accent"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex gap-4 text-sm">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-body hover:text-accent"
                    >
                      <HiArrowTopRightOnSquare size={16} /> Demo
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-body hover:text-accent"
                    >
                      <FaGithub size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
