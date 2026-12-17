import { HiArrowDownTray, HiEnvelope } from "react-icons/hi2";
import { profile } from "../data/profile";
import Reveal from "./Reveal";
import { LOADER_MS } from "./Loader";
import SocialIcons from "./SocialIcons";

// ចាប់ផ្តើម animation បន្ទាប់ពី loader បាត់
const T = LOADER_MS - 200;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-16"
    >
      <div className="animate-blob pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl" />
      <div
        className="animate-blob pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
        style={{ animationDelay: "-4s" }}
      />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="order-2 md:order-1">
          <Reveal delay={T}>
            <p className="mb-3 font-medium text-accent">សួស្តី ខ្ញុំគឺ</p>
          </Reveal>
          <Reveal delay={T + 120}>
            <h1 className="text-4xl font-extrabold text-strong sm:text-6xl">{profile.name}</h1>
          </Reveal>
          <Reveal delay={T + 240}>
            <h2 className="text-gradient-animate mt-3 bg-gradient-to-r from-accent via-accent2 to-accent bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
              {profile.role}
            </h2>
          </Reveal>
          <Reveal delay={T + 360}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={T + 480}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-sky-300 hover:shadow-lg hover:shadow-sky-500/40"
              >
                <HiEnvelope size={18} /> ទាក់ទងខ្ញុំ
              </a>
              {profile.cv && (
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 font-semibold text-strong transition duration-300 hover:-translate-y-1 hover:border-sky-400 hover:text-strong"
                >
                  <HiArrowDownTray size={18} /> ទាញយក CV
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={T + 600}>
            <SocialIcons className="mt-8" />
          </Reveal>
        </div>

        <Reveal delay={T + 200} direction="zoom" className="order-1 flex justify-center md:order-2">
          <div className="animate-float relative">
            <div className="avatar-glow" />
            <div className="avatar-pulse" />
            <div className="avatar-border">
              <img
                src={profile.photo}
                alt={profile.name}
                className="relative h-64 w-64 rounded-full border-4 border-page object-cover sm:h-80 sm:w-80"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
