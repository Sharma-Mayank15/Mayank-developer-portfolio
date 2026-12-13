"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { badgeGroups } from "@/utils/data/badges";
import TechIcon from "../tech-icon";

/*
 * Badge cabinet: one tab per platform (Claude Academy, LeetCode, GitHub). Badges float gently on a
 * card, pop in with a stagger when you switch tabs, and flip like a coin on hover, focus or tap to
 * show what the badge is for, when it was earned and a link to check it.
 * Reduced motion: no float or pop, and the flip becomes a cross-fade. Styles: globals.scss.
 */

const ICONS = { academy: "claude", leetcode: "leetcode", github: "github" };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function BadgeCoin({ badge, index, group }) {
  const [flipped, setFlipped] = useState(false);
  const round = group.key !== "academy";

  return (
    <li className="badge-pop" style={{ "--i": index }}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${badge.name}. ${flipped ? "Showing details" : "Show details"}`}
        className="badge-coin group"
        data-flipped={flipped || undefined}
        onClick={(e) => {
          if (e.target.closest("a")) return;
          setFlipped((f) => !f);
        }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        onMouseLeave={() => setFlipped(false)}
      >
        <div className="badge-float" style={{ "--d": `${(index % 7) * -0.9}s` }}>
          <div className="badge-coin__inner">
            <div className="badge-coin__face badge-coin__front">
              <span className="badge-coin__glow" aria-hidden />
              <Image
                src={badge.image}
                alt=""
                width={440}
                height={440}
                sizes="(min-width: 1024px) 150px, (min-width: 640px) 22vw, 30vw"
                className={`badge-coin__img ${round ? "badge-coin__img--round" : ""}`}
                draggable={false}
              />
            </div>
            <div className="badge-coin__face badge-coin__back" aria-hidden={!flipped}>
              <span className="line-clamp-2 text-pretty text-[10.5px] font-medium leading-tight text-fg sm:line-clamp-3 sm:text-[13px] sm:leading-snug">{badge.name}</span>
              <span className="mt-1.5 hidden text-pretty text-[11px] leading-snug text-fg-muted sm:block">{badge.about}</span>
              {badge.date && <span className="mt-1 font-mono text-[9.5px] text-fg-dim sm:mt-1.5 sm:text-[10px]">{badge.date}</span>}
              <a
                href={badge.url}
                target="_blank"
                rel="noreferrer"
                tabIndex={flipped ? 0 : -1}
                className="mt-1.5 inline-flex items-center gap-1 whitespace-nowrap font-mono text-[9.5px] text-signal sm:mt-2.5 sm:text-[10.5px] hover:text-signal-soft focus-visible:outline-none focus-visible:underline"
              >
                {group.linkLabel} <FiArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function BadgeCabinet() {
  const [active, setActive] = useState(badgeGroups[0].key);
  const group = badgeGroups.find((g) => g.key === active);
  const tabsRef = useRef(null);
  const [pill, setPill] = useState(null);

  // Slide the highlight pill under the active tab.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = tabsRef.current?.querySelector(`[data-key="${active}"]`);
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const onTabKey = (e) => {
    const i = badgeGroups.findIndex((g) => g.key === active);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = badgeGroups[(i + step + badgeGroups.length) % badgeGroups.length].key;
    setActive(next);
    tabsRef.current?.querySelector(`[data-key="${next}"]`)?.focus();
  };

  return (
    <div className="card badge-cabinet p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div ref={tabsRef} role="tablist" aria-label="Badge platforms" className="relative flex rounded-full border border-white/[0.08] bg-white/[0.03] p-1" onKeyDown={onTabKey}>
          {pill && <span className="badge-tabs__pill" style={{ transform: `translateX(${pill.x - 4}px)`, width: pill.w }} aria-hidden />}
          {badgeGroups.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              data-key={g.key}
              id={`badge-tab-${g.key}`}
              aria-selected={g.key === active}
              aria-controls="badge-panel"
              tabIndex={g.key === active ? 0 : -1}
              onClick={() => setActive(g.key)}
              className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] sm:px-4 sm:text-[13px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/60 ${
                g.key === active ? "text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              <TechIcon name={ICONS[g.key]} className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              {g.label}
            </button>
          ))}
        </div>
        {group.profile && (
          <a href={group.profile} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-[11px] text-fg-muted transition-colors hover:text-signal">
            {group.label} profile <FiArrowUpRight aria-hidden />
          </a>
        )}
      </div>

      <p key={`note-${active}`} className="badge-note mt-4 max-w-2xl text-pretty text-sm text-fg-muted">
        {group.note} <span className="text-fg-dim">Hover or tap a badge to flip it.</span>
      </p>

      <ul
        key={active}
        id="badge-panel"
        role="tabpanel"
        aria-labelledby={`badge-tab-${active}`}
        className={`mt-6 grid gap-x-3 gap-y-5 sm:gap-x-5 ${
          group.items.length > 6 ? "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {group.items.map((b, i) => (
          <BadgeCoin key={b.slug} badge={b} index={i} group={group} />
        ))}
      </ul>
    </div>
  );
}
