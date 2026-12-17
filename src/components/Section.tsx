import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function Section({ id, title, subtitle, children }: Props) {
  return (
    <section id={id} className="scroll-mt-16 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="text-3xl font-bold text-strong sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
          <div className="mt-3 h-1 w-16 rounded bg-gradient-to-r from-accent to-accent2" />
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
