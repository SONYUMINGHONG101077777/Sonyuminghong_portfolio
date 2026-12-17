import { useState, type FormEvent } from "react";
import { HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";
import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import SocialIcons from "./SocialIcons";

const inputClass =
  "w-full rounded-xl border border-line-strong bg-card px-4 py-3 text-strong placeholder:text-faint outline-none transition focus:border-sky-400 focus:shadow-lg focus:shadow-sky-500/10";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // បើក mail app របស់អ្នកប្រើ (មិនត្រូវការ backend)
  // ចង់ប្រើ Formspree / EmailJS វិញ អាចជំនួសនៅទីនេះ
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`សារពី ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const info = [
    { icon: HiEnvelope, text: profile.email, href: `mailto:${profile.email}` },
    { icon: HiPhone, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: HiMapPin, text: profile.location },
  ];

  return (
    <Section id="contact" title="ទំនាក់ទំនង" subtitle="មានគម្រោង ឬសំណួរ? សូមផ្ញើសារមកខ្ញុំ">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal direction="left">
          <ul className="space-y-5">
            {info.map(({ icon: Icon, text, href }) => (
              <li key={text} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-400/10 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-slate-950">
                  <Icon size={22} />
                </span>
                {href ? (
                  <a href={href} className="text-body hover:text-strong">
                    {text}
                  </a>
                ) : (
                  <span className="text-body">{text}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 mb-3 text-sm text-muted">តាមដានខ្ញុំ៖</p>
          <SocialIcons />
        </Reveal>

        <Reveal direction="right" delay={150}>
          <form onSubmit={onSubmit} className="space-y-4">
            <input
              required
              className={inputClass}
              placeholder="ឈ្មោះរបស់អ្នក"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              type="email"
              className={inputClass}
              placeholder="អ៊ីមែលរបស់អ្នក"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              required
              rows={5}
              className={inputClass}
              placeholder="សាររបស់អ្នក..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-sky-300 hover:shadow-lg hover:shadow-sky-500/40"
            >
              ផ្ញើសារ
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
