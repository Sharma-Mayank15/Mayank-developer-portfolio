"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { badgeGroups } from "@/utils/data/badges";
import TechIcon from "../tech-icon";

/*
 * Badge cabinet: one tab per platform (Claude Academy, LeetCode, GitHub).
 * Shelf: badges pop in with a stagger when a tab opens and float gently. Hover tilts a badge toward
 * the pointer like a held medal, with a holographic shine masked to its shape and a light sweep.
 * Viewer (click / Enter): the badge flies out of the shelf, spins in like a tossed coin over a burst
 * of rays and sparks, then follows the pointer in 3D. Arrows, swipe, Esc, focus trap.
 * Reduced motion: no float, pop, tilt, spin or burst. Styles: globals.scss "Badge cabinet".
 */

const ICONS = { academy: "claude", leetcode: "leetcode", github: "github" };
const SPARKS = 14;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pointer-tracked tilt: writes CSS vars on the element, no React state per frame.
function tiltHandlers(max) {
  return {
    onPointerMove: (e) => {
      if (e.pointerType === "touch" || reducedMotion()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    },
    onPointerLeave: (e) => {
      const s = e.currentTarget.style;
      ["--rx", "--ry", "--mx", "--my"].forEach((v) => s.removeProperty(v));
    },
  };
}

// Unoptimized on purpose: the PNGs are small, and shelf and viewer then share one cached file, so the
// viewer never waits on a new size mid-spin.
function BadgeArt({ badge, priority, className = "" }) {
  return (
    <span className={`badge-art ${className}`} style={{ "--mask": `url(${badge.image})` }}>
      <Image src={badge.image} alt="" width={440} height={440} unoptimized priority={priority} draggable={false} className="badge-art__img" />
      <span className="badge-art__holo" aria-hidden />
      <span className="badge-art__sweep" aria-hidden />
    </span>
  );
}

function BadgeCoin({ badge, index, onOpen, showLabel }) {
  const tilt = tiltHandlers(26);
  return (
    <li className="badge-pop" style={{ "--i": index }}>
      <button
        type="button"
        className="badge-coin"
        aria-label={`${badge.name}. Open badge`}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => onOpen(index, e.currentTarget, e.detail === 0)}
        {...tilt}
      >
        <span className="badge-float" style={{ "--d": `${(index % 7) * -0.9}s` }}>
          <span className="badge-coin__tilt">
            <span className="badge-coin__glow" aria-hidden />
            <BadgeArt badge={badge} />
          </span>
        </span>
        {showLabel && <span className="badge-coin__label">{badge.name}</span>}
      </button>
    </li>
  );
}

function BadgeViewer({ group, start, onClose }) {
  const items = group.items;
  const n = items.length;
  const [index, setIndex] = useState(start.index);
  const [dir, setDir] = useState(0);
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef(null);
  const flyRef = useRef(null);
  const closeRef = useRef(null);
  const swipe = useRef(null);
  const badge = items[index];
  const tilt = tiltHandlers(34);

  const go = useCallback(
    (step) => {
      setDir(step);
      setIndex((i) => (i + step + n) % n);
    },
    [n]
  );

  const close = useCallback(() => {
    if (reducedMotion()) return onClose();
    setClosing(true);
    setTimeout(onClose, 260);
  }, [onClose]);

  useEffect(() => setMounted(true), []);

  // Lock scroll, focus the close button, hand focus back on close (keyboard opens only).
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const trigger = start.trigger;
    return () => {
      document.body.style.overflow = prev;
      if (trigger) trigger.focus({ preventScroll: true });
      else document.activeElement?.blur?.();
    };
  }, [mounted, start.trigger]);

  // Fly the badge out of its shelf spot into the stage (FLIP); the coin spin runs inside it.
  useEffect(() => {
    const el = flyRef.current;
    const from = start.rect;
    if (!mounted || !el || !from || reducedMotion() || !el.animate) return;
    const to = el.getBoundingClientRect();
    if (!to.width) return;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` }, { transform: "none" }], {
      duration: 700,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    });
  }, [mounted, start.rect]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") return go(1);
      if (e.key === "ArrowLeft") return go(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = [...dialogRef.current.querySelectorAll("a[href],button:not([disabled])")].filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  if (!mounted) return null;

  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="badge-viewer-title" className="badge-viewer fixed inset-0 z-[100] flex flex-col" data-closing={closing || undefined}>
      <div className="cert-viewer__backdrop absolute inset-0" onClick={close} aria-hidden />

      <div className="relative z-10 flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
        <span className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <TechIcon name={ICONS[group.key]} className="h-3.5 w-3.5" />
          {group.label}
        </span>
        <button ref={closeRef} type="button" onClick={close} className="cert-viewer__btn grid" aria-label="Close badge">
          <FiX aria-hidden />
        </button>
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center gap-3 px-3 sm:gap-8 sm:px-6">
        <button type="button" onClick={() => go(-1)} className="cert-viewer__btn hidden sm:grid" aria-label="Previous badge">
          <FiArrowLeft aria-hidden />
        </button>

        <div className="badge-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div key={`burst-${index}`} className="badge-burst" aria-hidden>
            <span className="badge-burst__rays" />
            <span className="badge-burst__ring" />
            {Array.from({ length: SPARKS }, (_, i) => (
              <span
                key={i}
                className="badge-burst__spark"
                style={{ "--a": `${(360 / SPARKS) * i + (i % 2) * 9}deg`, "--r": `${i % 3 === 0 ? 300 : 240}%`, "--t": `${(i % 4) * 40}ms` }}
              />
            ))}
          </div>
          <div ref={flyRef} className="badge-stage__fly">
            <div className="badge-stage__tilt" {...tilt}>
              <div key={index} className="badge-stage__spin" data-dir={dir}>
                <BadgeArt badge={badge} priority className="badge-art--big" />
              </div>
            </div>
          </div>
        </div>

        <button type="button" onClick={() => go(1)} className="cert-viewer__btn hidden sm:grid" aria-label="Next badge">
          <FiArrowRight aria-hidden />
        </button>
      </div>

      <div key={`cap-${index}`} className="badge-caption relative z-10 mx-auto w-full max-w-xl px-5 pb-6 pt-2 text-center sm:pb-10">
        <h3 id="badge-viewer-title" className="text-balance font-serif text-2xl text-fg sm:text-3xl">
          {badge.name}
        </h3>
        <p className="mt-2 text-pretty text-sm text-fg-muted">
          {badge.about}
          {badge.date && <span className="text-fg-dim"> in {badge.date}</span>}
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(-1)} className="cert-viewer__btn grid sm:hidden" aria-label="Previous badge">
            <FiArrowLeft aria-hidden />
          </button>
          <a href={badge.url} target="_blank" rel="noreferrer" className="btn-primary">
            {group.linkLabel} <FiArrowUpRight aria-hidden />
          </a>
          <button type="button" onClick={() => go(1)} className="cert-viewer__btn grid sm:hidden" aria-label="Next badge">
            <FiArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function BadgeCabinet() {
  const [active, setActive] = useState(badgeGroups[0].key);
  const [open, setOpen] = useState(null);
  const group = badgeGroups.find((g) => g.key === active);
  const tabsRef = useRef(null);
  const [pill, setPill] = useState(null);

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

  const onOpen = useCallback((index, el, viaKeyboard) => {
    const art = el.querySelector(".badge-art") || el;
    setOpen({ index, rect: art.getBoundingClientRect(), trigger: viaKeyboard ? el : null });
  }, []);
  const onClose = useCallback(() => setOpen(null), []);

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
              className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/60 sm:px-4 sm:text-[13px] ${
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
        {group.note} <span className="text-fg-dim">Click any badge to open it.</span>
      </p>

      <ul
        key={active}
        id="badge-panel"
        role="tabpanel"
        aria-labelledby={`badge-tab-${active}`}
        className={`mt-6 grid gap-x-3 gap-y-6 sm:gap-x-5 ${group.items.length > 6 ? "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-4"}`}
      >
        {group.items.map((b, i) => (
          <BadgeCoin key={b.slug} badge={b} index={i} onOpen={onOpen} showLabel={group.key !== "academy"} />
        ))}
      </ul>

      {open && <BadgeViewer group={group} start={open} onClose={onClose} />}
    </div>
  );
}
