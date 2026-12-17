import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="អំពីខ្ញុំ" subtitle="ស្គាល់ខ្ញុំបន្ថែមទៀត">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 leading-relaxed text-body">
          {profile.about.map((p, i) => (
            <Reveal key={i} direction="left" delay={i * 150}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 md:grid-cols-1">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} direction="right" delay={i * 150}>
              <div className="rounded-2xl border border-line bg-card p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-sky-400/60">
                <div className="text-3xl font-extrabold text-accent">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
