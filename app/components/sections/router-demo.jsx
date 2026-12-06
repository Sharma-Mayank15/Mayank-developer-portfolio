"use client";

import { useEffect, useRef, useState } from "react";

// Illustrative replay of the local AI dashboard: live analytics tiles plus the router sending each
// query to the model that suits it. Plays on its own while on screen, like a short screen recording.
// Numbers are representative, not live.
const RUNS = [
  { from: "phone", q: "summarise this 40-page PDF", route: "rag → qwen3.5-9b", ms: "2.8s" },
  { from: "mac", q: "fix this TypeError in my hook", route: "qwen3.5-9b · fast", ms: "1.4s" },
  { from: "phone", q: "plan a 3-step agent workflow", route: "nemotron · thinking", ms: "3.1s" },
];
const LINES = RUNS.length * 3;
const TICK_MS = 700;
const SPARK = [22.4, 24.1, 23.2, 25.6, 24.8, 22.9, 25.9, 24.3, 23.7, 25.2, 24.6, 26.1];

export default function RouterDemo() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(LINES);
      return;
    }
    const t = setInterval(() => setStep((s) => (s >= LINES + 4 ? 0 : s + 1)), TICK_MS);
    return () => clearInterval(t);
  }, [visible]);

  const done = Math.min(Math.floor(step / 3), RUNS.length);
  const speed = SPARK[step % SPARK.length].toFixed(1);
  const max = Math.max(...SPARK);
  const pts = SPARK.map((v, i) => `${(i / (SPARK.length - 1)) * 100},${28 - ((v - 20) / (max - 20)) * 24}`).join(" ");

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-950 font-mono text-[11.5px] leading-relaxed"
      role="img"
      aria-label="Illustration: the local AI dashboard showing live speed and usage analytics, with queries from a phone and a Mac routed to different local models"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5 text-fg-dim">
        <span className="truncate">local-ai · dashboard</span>
        <span className="flex shrink-0 items-center gap-1.5 text-ok">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ok" /> offline · on-device GPU
        </span>
      </div>

      <div aria-hidden="true">
        {/* analytics tiles */}
        <div className="grid grid-cols-3 border-b border-white/[0.07]">
          <div className="border-r border-white/[0.07] px-4 py-3">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">speed</div>
            <div className="mt-1 text-base text-fg tabular-nums">
              {speed} <span className="text-[10px] text-fg-dim">tok/s</span>
            </div>
            <svg viewBox="0 0 100 30" className="mt-1 h-5 w-full" preserveAspectRatio="none">
              <polyline points={pts} fill="none" stroke="#3ddc97" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="border-r border-white/[0.07] px-4 py-3">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">replies today</div>
            <div className="mt-1 text-base text-fg tabular-nums">{41 + done}</div>
            <div className="mt-1 text-[10px] text-fg-dim">$0 API spend</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">devices</div>
            <div className="mt-1 text-fg">mac · phone</div>
            <div className="mt-1 text-[10px] text-signal">via tailscale</div>
          </div>
        </div>

        {/* router log */}
        <ul className="min-h-[9.5rem] space-y-0.5 p-4">
          {RUNS.map((r, i) => {
            const base = i * 3;
            return (
              <li key={r.q} className="space-y-0.5">
                {step > base && (
                  <div className="truncate text-fg">
                    <span className="text-signal">›</span> <span className="text-fg-dim">[{r.from}]</span> {r.q}
                  </div>
                )}
                {step > base + 1 && (
                  <div className="truncate pl-3 text-fg-muted">
                    route → <span className="text-fg">{r.route}</span>
                  </div>
                )}
                {step > base + 2 && (
                  <div className="truncate pl-3 text-ok">
                    ✓ {r.ms} <span className="text-fg-dim">· 0 tokens sent to the cloud</span>
                  </div>
                )}
              </li>
            );
          })}
          {step <= LINES && <li className="inline-block h-3.5 w-1.5 animate-blink bg-fg-muted align-middle" />}
        </ul>
      </div>
    </div>
  );
}
