"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiMaximize2, FiPause, FiPlay, FiX } from "react-icons/fi";
import { certificates } from "@/utils/data/certificates";

/*
 * Certificate wall: two rows of real certificate images drifting in opposite directions on a
 * tilted 3D plane. Hovering or focusing the wall pauses the drift and flattens the plane; clicking a
 * certificate grows it into a full-screen viewer (FLIP from the card) with prev/next, keyboard,
 * swipe, a thumbnail strip and a link to verify the credential.
 * Reduced motion: no drift, no tilt, rows become plain horizontal scrollers. Styles: globals.scss.
 */

const ROWS = [certificates.filter((_, i) => i % 2 === 0), certificates.filter((_, i) => i % 2 === 1)];
const indexOf = (slug) => certificates.findIndex((c) => c.slug === slug);
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function CertCard({ cert, onOpen, duplicate }) {
  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate || undefined}
      aria-label={duplicate ? undefined : `Preview certificate: ${cert.title}`}
      // Mouse-down focus would make the browser scroll the moving row to the card, so the click
      // would land on a different card. Keyboard focus is unaffected.
      onMouseDown={(e) => e.preventDefault()}
      // detail is 0 for a click made with Enter/Space, so only keyboard users get focus back on close.
      onClick={(e) => onOpen(indexOf(cert.slug), e.currentTarget, e.detail === 0)}
      className="cert-card group"
      data-duplicate={duplicate || undefined}
    >
      <Image src={cert.image} alt="" width={1152} height={872} sizes="(min-width: 768px) 300px, 232px" className="cert-card__img" />
      <span className="cert-card__meta">
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-medium text-fg">{cert.title}</span>
          <span className="mt-0.5 block font-mono text-[10px] text-fg-muted">
            {cert.issuer} · {cert.issued}
          </span>
        </span>
        <FiMaximize2 className="h-3.5 w-3.5 shrink-0 text-fg-muted" aria-hidden />
      </span>
    </button>
  );
}

export default function CertificateWall() {
  const [open, setOpen] = useState(null); // { index, rect, trigger }
  const [paused, setPaused] = useState(false);

  const onOpen = useCallback((index, trigger, viaKeyboard) => {
    const img = trigger.querySelector("img");
    setOpen({ index, rect: img?.getBoundingClientRect() ?? null, trigger: viaKeyboard ? trigger : null });
  }, []);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 px-1">
        <p className="max-w-xl text-pretty text-sm text-fg-muted">
          From Anthropic Academy, Google, IBM and more, from Claude Code and agent skills to AI apps in Python. Click
          any one to see it full size and verify the credential.
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="cert-motion-toggle flex items-center gap-1.5 font-mono text-[11px] text-fg-muted transition-colors hover:text-signal focus-visible:text-signal focus-visible:outline-none"
          aria-pressed={paused}
        >
          {paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>

      <div className="cert-wall" data-paused={paused || undefined}>
        <div className="cert-wall__plane">
          {ROWS.map((row, r) => (
            <div key={r} className="cert-row mask-fade-x">
              <ul className={`cert-track ${r ? "cert-track--rev" : ""}`} style={{ "--dur": `${row.length * 9}s` }}>
                {[0, 1, 2, 3].map((copy) =>
                  row.map((c) => (
                    <li key={`${copy}-${c.slug}`} className="cert-cell" aria-hidden={copy > 0 || undefined}>
                      <CertCard cert={c} onOpen={onOpen} duplicate={copy > 0} />
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {open && <CertViewer start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function CertViewer({ start, onClose }) {
  const [index, setIndex] = useState(start.index);
  const [dir, setDir] = useState(0); // -1 prev, 1 next, 0 first open
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef(null);
  const frameRef = useRef(null);
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);
  const swipe = useRef(null);
  const cert = certificates[index];
  const n = certificates.length;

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

  // Lock page scroll, move focus in, give it back to the card on close.
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const trigger = start.trigger;
    return () => {
      document.body.style.overflow = prev;
      // Keyboard opens return focus to the card. Mouse opens drop focus, so the wall (which pauses
      // while it holds focus) keeps drifting after the viewer closes.
      if (trigger) trigger.focus({ preventScroll: true });
      else document.activeElement?.blur?.();
    };
  }, [mounted, start.trigger]);

  // Grow the image out of the card it was opened from (FLIP).
  useEffect(() => {
    const el = frameRef.current;
    const from = start.rect;
    if (!mounted || !el || !from || reducedMotion() || !el.animate) return;
    const to = el.getBoundingClientRect();
    if (!to.width) return;
    const s = from.width / to.width;
    el.animate(
      [
        { transformOrigin: "top left", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})`, borderRadius: "14px" },
        { transformOrigin: "top left", transform: "none", borderRadius: "14px" },
      ],
      { duration: 620, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  }, [mounted, start.rect]);

  // Keyboard: arrows to move, Esc to close, Tab stays inside the dialog.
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

  // Keep the active thumbnail in view.
  useEffect(() => {
    const t = thumbsRef.current?.querySelector(`[data-i="${index}"]`);
    t?.scrollIntoView({ block: "nearest", inline: "center", behavior: reducedMotion() ? "auto" : "smooth" });
  }, [index]);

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
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-title"
      className="cert-viewer fixed inset-0 z-[100] flex flex-col"
      data-closing={closing || undefined}
    >
      <div className="cert-viewer__backdrop absolute inset-0" onClick={close} aria-hidden />

      <div className="relative z-10 flex items-center justify-end px-4 pt-4 sm:px-6 sm:pt-5">
        <button ref={closeRef} type="button" onClick={close} className="cert-viewer__btn grid" aria-label="Close preview">
          <FiX aria-hidden />
        </button>
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center gap-3 px-3 sm:gap-6 sm:px-6">
        <button type="button" onClick={() => go(-1)} className="cert-viewer__btn hidden sm:grid" aria-label="Previous certificate">
          <FiArrowLeft aria-hidden />
        </button>

        <div ref={frameRef} className="cert-viewer__frame" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div key={index} className="cert-viewer__slide" data-dir={dir}>
            <Image
              src={cert.image}
              alt={`${cert.title} certificate of completion, issued to Mayank Sharma by ${cert.issuer}`}
              width={1152}
              height={872}
              sizes="(min-width: 1024px) 960px, 100vw"
              priority
              draggable={false}
              className="h-full w-full select-none object-cover"
            />
          </div>
        </div>

        <button type="button" onClick={() => go(1)} className="cert-viewer__btn hidden sm:grid" aria-label="Next certificate">
          <FiArrowRight aria-hidden />
        </button>
      </div>

      <div className="cert-viewer__info relative z-10 mx-auto w-full max-w-[960px] px-4 pb-4 pt-5 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div key={index} className="cert-viewer__caption min-w-0">
            <h3 id="cert-viewer-title" className="text-lg font-medium text-fg sm:text-xl">
              {cert.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-fg-muted">
              {cert.issuer} · Issued {cert.issued} · Credential ID {cert.id}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(-1)} className="cert-viewer__btn grid sm:hidden" aria-label="Previous certificate">
              <FiArrowLeft aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} className="cert-viewer__btn grid sm:hidden" aria-label="Next certificate">
              <FiArrowRight aria-hidden />
            </button>
            <a href={cert.url} target="_blank" rel="noreferrer" className="btn-primary !py-2">
              Verify credential <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>

        <div ref={thumbsRef} className="cert-viewer__thumbs mt-5 hidden gap-2 overflow-x-auto pb-1 md:flex" role="group" aria-label="All certificates">
          {certificates.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              data-i={i}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                setIndex(i);
              }}
              className="cert-viewer__thumb"
              aria-label={c.title}
              aria-current={i === index || undefined}
            >
              <Image src={c.image} alt="" width={1152} height={872} sizes="88px" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
