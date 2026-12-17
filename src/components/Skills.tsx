import { skills } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="ជំនាញ" subtitle="បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {skills.map(({ name, icon: Icon, color }, i) => (
          <Reveal as="li" key={name} direction="zoom" delay={(i % 4) * 100 + Math.floor(i / 4) * 80}>
            <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-2 hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/10">
              <Icon
                size={40}
                className={`${color} transition duration-300 group-hover:scale-125 group-hover:rotate-6`}
              />
              <span className="text-sm font-medium text-strong">{name}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
