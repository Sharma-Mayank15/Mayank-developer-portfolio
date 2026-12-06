"use client";

import { Fragment, useEffect, useRef } from "react";

/* Giant outlined words in two rows that slide in opposite directions as the page scrolls     */
/* (plus a slow drift). The word nearest the centre of the screen fills in. Pure function of  */
/* scroll position and time: no pinning, the page always scrolls normally. Static under       */
/* reduced motion.                                                                             */

const ROWS = [
  { words: ["Computer vision", "RAG", "LLM agents", "Deep RL", "Local LLMs"], dir: -1, fill: "signal" },
  { words: ["YOLO", "LangChain", "Ollama", "FastAPI", "React", "Claude Code"], dir: 1, fill: "fg" },
];
const COPIES = 3; // enough repeats to cover any screen width while wrapping
const SCROLL_FACTOR = 0.35; // px of horizontal travel per px scrolled
const DRIFT = 0.012; // px per ms of slow constant drift

function Row({ row, rowRef }) {
  return (
    <div className="overflow-hidden whitespace-nowrap py-1 md:py-2">
      <div ref={rowRef} className="inline-flex will-change-transform">
        {Array.from({ length: COPIES }).map((_, c) => (
          <div key={c} data-set={c === 0 ? "" : undefined} className="inline-flex items-center" aria-hidden={c > 0 ? "true" : undefined}>
            {row.words.map((w) => (
              <Fragment key={w}>
                <span data-word="" data-fill={row.fill} className="word-outline px-[0.18em] uppercase">
                  {w}
                </span>
                <span className="mx-[0.1em] inline-block h-[0.14em] w-[0.14em] shrink-0 rounded-full bg-signal" />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WordMarquee() {
  const sectionRef = useRef(null);
  const rowRefs = [useRef(null), useRef(null)];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = rowRefs.map((r) => r.current);

    const widths = rows.map(() => 0);
    const measure = () => {
      rows.forEach((el, i) => {
        const set = el?.querySelector("[data-set]");
        widths[i] = set ? set.getBoundingClientRect().width : 0;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    rows.forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(measure);

    // Fill the word closest to the viewport centre in each row.
    const highlight = () => {
      const cx = window.innerWidth / 2;
      rows.forEach((el) => {
        if (!el) return;
        let best = null;
        let bestD = Infinity;
        el.querySelectorAll("[data-word]").forEach((w) => {
          const r = w.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - cx);
          if (d < bestD) { bestD = d; best = w; }
          w.removeAttribute("data-on");
        });
        best?.setAttribute("data-on", "");
      });
    };

    if (reduced) {
      highlight();
      return () => ro.disconnect();
    }

    let visible = false;
    let raf = 0;
    let last = 0;
    let drift = 0;
    let frameN = 0;
    const frame = (ts) => {
      const dt = last ? Math.min(ts - last, 100) : 0;
      last = ts;
      drift += dt * DRIFT;
      const base = window.scrollY * SCROLL_FACTOR + drift;
      rows.forEach((el, i) => {
        const w = widths[i];
        if (!el || !w) return;
        const dir = ROWS[i].dir;
        // dir -1 moves left; dir 1 moves right. Wrap within one set width.
        const off = ((base % w) + w) % w;
        const x = dir < 0 ? -off : off - w;
        el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      });
      if (frameN++ % 6 === 0) highlight(); // cheap enough at ~10 Hz
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      last = 0;
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(section);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="What I build with: computer vision, RAG, LLM agents, deep RL, local LLMs, YOLO, LangChain, Ollama, FastAPI, React, Claude Code"
      className="relative select-none overflow-hidden border-y border-white/[0.06] py-10 md:py-16"
    >
      <div className="text-[clamp(3.25rem,11vw,10rem)] font-semibold leading-[1.02] tracking-[-0.03em]" aria-hidden="true">
        <Row row={ROWS[0]} rowRef={rowRefs[0]} />
        <Row row={ROWS[1]} rowRef={rowRefs[1]} />
      </div>
      {/* soft edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink-950 to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink-950 to-transparent md:w-32" />
    </section>
  );
}
