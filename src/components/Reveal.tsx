import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

type Direction = "up" | "down" | "left" | "right" | "zoom";

interface Props {
  children: ReactNode;
  /** ពន្យារពេលជា milliseconds */
  delay?: number;
  direction?: Direction;
  className?: string;
  as?: ElementType;
}

const hidden: Record<Direction, string> = {
  up: "translate-y-12 opacity-0",
  down: "-translate-y-12 opacity-0",
  left: "-translate-x-12 opacity-0",
  right: "translate-x-12 opacity-0",
  zoom: "scale-90 opacity-0",
};

const shown = "translate-x-0 translate-y-0 scale-100 opacity-100";

/** Animate ចូលមកពេល element លេចឡើងក្នុងអេក្រង់ (scroll animation) */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? shown : hidden[direction]
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
