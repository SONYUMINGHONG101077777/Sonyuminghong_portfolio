import { useState } from "react";
import { FaPlay, FaYoutube } from "react-icons/fa";
import { channel, videos, type VideoItem } from "../data/extra";
import Reveal from "./Reveal";
import Section from "./Section";

/** ទាញ ID ចេញពីតំណ YouTube គ្រប់ទម្រង់ */
function getYoutubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function VideoCard({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);
  const id = getYoutubeId(video.url);

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-2 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-500/10">
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900">
        {playing && id ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => (id ? setPlaying(true) : window.open(video.url, "_blank"))}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 h-full w-full"
          >
            {id && thumbOk && (
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt={video.title}
                loading="lazy"
                onError={() => setThumbOk(false)}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/10">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition duration-300 group-hover:scale-110">
                <FaPlay size={22} className="ml-1" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-strong">{video.title}</h3>
        {video.description && (
          <p className="mt-2 text-sm leading-relaxed text-muted">{video.description}</p>
        )}
      </div>
    </article>
  );
}

export default function Videos() {
  return (
    <Section id="videos" title="វីដេអូ YouTube" subtitle="វីដេអូដែលខ្ញុំបានផលិត">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <Reveal key={v.url} delay={i * 150} className="h-full">
            <VideoCard video={v} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-10 flex justify-center">
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/40"
        >
          <FaYoutube size={20} /> {channel.name}
        </a>
      </Reveal>
    </Section>
  );
}
