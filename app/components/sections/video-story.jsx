"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SPEEDS } from "./scroll-story";

/* ------------------------------------------------------------------ */
/* Video-style project explainer.                                      */
/*                                                                     */
/* A looping SVG animation (project-visuals.jsx) framed like a player: */
/* window chrome, play/pause, speed, progress. Beside it, captions     */
/* step through how the system works, and a highlight box on the       */
/* visual follows the active caption. A different format from the 3D   */
/* exploded view, so the projects don't all look the same.             */
/*                                                                     */
/* story: { id, ariaLabel, eyebrow, heading, windowTitle, Visual,      */
/*          mirror?, steps: [{ label, title, body, focus: [x,y,w,h] }],*/
/*          closing: { line, href, linkLabel } }                       */
/* focus is in the visual's 400×250 viewBox units.                     */
/* ------------------------------------------------------------------ */

const STEP_MS = 3600; // per caption, at 1×
const END_HOLD_MS = 1800; // pause on the last caption before looping
const VB = { w: 400, h: 250 };

const num = (i) => String(i + 1).padStart(2, "0");
const fmt = (ms) => {
  const t = Math.floor(ms / 1000);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

export default function VideoStory({ story }) {
  const { steps, Visual, closing } = story;
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const progressRef = useRef(null);
  const timeRef = useRef(null);
  const stepFills = useRef([]);
  const clock = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [visible, setVisible] = useState(false);
  const [loop, setLoop] = useState(0); // bumping it remounts the visual, so one-shot animations replay
  const [reduced, setReduced] = useState(false);
  const total = steps.length * STEP_MS;
  const running = playing && visible && !reduced;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Clock: drives captions, the focus box and the progress bars. Bars are written directly (no re-render).
  useEffect(() => {
    let raf = 0;
    let last = 0;
    let shownStep = -1;
    const frame = (ts) => {
      const dt = last ? Math.min(ts - last, 100) : 0;
      last = ts;
      if (running) {
        clock.current += dt * speed;
        if (clock.current >= total + END_HOLD_MS) {
          clock.current = 0;
          setLoop((n) => n + 1);
        }
      }
      const t = Math.min(clock.current, total - 1);
      const step = Math.floor(t / STEP_MS);
      if (step !== shownStep) {
        shownStep = step;
        setActive(step);
      }
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${(t / total).toFixed(4)})`;
      if (timeRef.current) timeRef.current.textContent = `${fmt(clock.current)} / ${fmt(total)}`;
      stepFills.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - i * STEP_MS) / STEP_MS)).toFixed(4)})`;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, total]);

  // The visual's own CSS animations follow the same play/pause and speed.
  const syncAnimations = useCallback(() => {
    const el = mediaRef.current;
    if (!el || !el.getAnimations) return;
    for (const a of el.getAnimations({ subtree: true })) {
      a.playbackRate = speed;
      if (!running && a.playState === "running") a.pause();
      else if (running && a.playState === "paused") a.play();
    }
  }, [running, speed]);

  useEffect(() => {
    syncAnimations();
    const el = mediaRef.current;
    if (!el) return;
    el.addEventListener("animationstart", syncAnimations); // animations that start later (e.g. after a loop)
    return () => el.removeEventListener("animationstart", syncAnimations);
  }, [syncAnimations, loop]);

  const seek = (i) => {
    clock.current = i * STEP_MS;
  };

  const focus = steps[active]?.focus;
  const textCol = (
    <div className="min-w-0">
      <p className="eyebrow flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        {story.eyebrow}
      </p>
      <h3 className="mt-4 text-balance text-2xl font-medium tracking-tight text-fg sm:text-3xl md:text-4xl">{story.heading}</h3>

      <ol className="mt-7 space-y-1">
        {steps.map((step, i) => {
          const on = reduced || i === active;
          return (
            <li key={step.label}>
              <button
                type="button"
                onClick={() => seek(i)}
                aria-current={i === active ? "step" : undefined}
                className={`group w-full rounded-xl px-4 py-3 text-left transition-colors ${on ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"}`}
              >
                <span className="flex items-baseline gap-3">
                  <span className={`font-mono text-[11px] ${on ? "text-signal" : "text-fg-dim"}`}>{num(i)}</span>
                  <span className={`text-[15px] font-medium tracking-tight ${on ? "text-fg" : "text-fg-muted group-hover:text-fg"}`}>
                    {step.title}
                  </span>
                  <span className="ml-auto hidden font-mono text-[10.5px] text-fg-dim sm:inline">{step.label}</span>
                </span>
                <span
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <span className="overflow-hidden">
                    <span className="block pl-[1.9rem] pt-1.5 text-sm leading-relaxed text-fg-muted">{step.body}</span>
                  </span>
                </span>
                {!reduced && (
                  <span className="ml-[1.9rem] mt-2.5 block h-px overflow-hidden bg-white/[0.06]" aria-hidden="true">
                    <span
                      ref={(el) => { stepFills.current[i] = el; }}
                      className="block h-full origin-left scale-x-0 bg-signal/70"
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <a href={closing.href} className="link-underline ml-4 mt-5 inline-block pb-0.5 font-mono text-xs text-signal">
        {closing.linkLabel}
      </a>
    </div>
  );

  const media = (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
        {/* window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5 font-mono text-[11px] text-fg-dim">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </span>
          <span className="truncate">{story.windowTitle}</span>
          <span className={`flex items-center gap-1.5 ${running ? "text-ok" : "text-fg-dim"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${running ? "animate-blink bg-ok" : "bg-fg-dim"}`} />
            {running ? "live" : "paused"}
          </span>
        </div>

        {/* the animation + focus box following the active caption */}
        <div ref={mediaRef} className="relative aspect-[8/5] overflow-hidden bg-ink-950" aria-hidden="true">
          <div key={loop} className="reveal is-visible absolute inset-0">
            <Visual />
          </div>
          {focus && !reduced && (
            <span
              className="pointer-events-none absolute rounded-md border border-signal shadow-[0_0_0_9999px_rgba(7,8,10,0.38),0_0_24px_rgba(255,107,44,0.35)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                left: `${(focus[0] / VB.w) * 100}%`,
                top: `${(focus[1] / VB.h) * 100}%`,
                width: `${(focus[2] / VB.w) * 100}%`,
                height: `${(focus[3] / VB.h) * 100}%`,
              }}
            />
          )}
        </div>

        {/* player controls */}
        {!reduced && (
          <div className="flex items-center gap-3 border-t border-white/[0.07] px-3 py-2.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause animation" : "Play animation"}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/[0.14] bg-white/[0.04] text-fg transition-colors hover:border-signal/60 hover:bg-signal/[0.08]"
            >
              {playing ? (
                <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1" /><rect x="9" y="3" width="3" height="10" rx="1" /></svg>
              ) : (
                <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current" aria-hidden="true"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" /></svg>
              )}
            </button>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/[0.1]" aria-hidden="true">
              <span ref={progressRef} className="absolute inset-0 origin-left scale-x-0 bg-signal" />
            </div>
            <span ref={timeRef} className="hidden shrink-0 font-mono text-[10.5px] tabular-nums text-fg-dim sm:inline">
              00:00 / {fmt(total)}
            </span>
            <button
              type="button"
              onClick={() => setSpeed((v) => SPEEDS[(SPEEDS.indexOf(v) + 1) % SPEEDS.length])}
              aria-label={`Playback speed ${speed}×, change speed`}
              className="h-7 min-w-[2.6rem] shrink-0 rounded-full border border-white/[0.14] bg-white/[0.04] px-2 font-mono text-[11px] tabular-nums text-fg transition-colors hover:border-signal/60 hover:bg-signal/[0.08]"
            >
              {speed}×
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-center font-mono text-[10.5px] text-fg-dim">
        {closing.line}
      </p>
    </div>
  );

  return (
    <section ref={sectionRef} id={story.id} aria-label={story.ariaLabel} className="container-page py-14 md:py-20">
      <div
        className={`grid items-center gap-8 lg:gap-14 ${
          story.mirror ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        }`}
      >
        {/* media first on phones; on desktop, mirror decides the side */}
        <div className={story.mirror ? "lg:order-1" : "lg:order-2"}>{media}</div>
        <div className={story.mirror ? "lg:order-2" : "lg:order-1"}>{textCol}</div>
      </div>
    </section>
  );
}
