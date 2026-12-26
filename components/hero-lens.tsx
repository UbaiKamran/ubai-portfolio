"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SWEEP_MS = 2500;
const FOLLOW = 0.1;

/** Portrait size and the centre of the face within it, for each crop. */
const WIDE_CROP = { w: 1672, h: 941, faceX: 0.54, faceY: 0.45, top: 0.5 };
const TALL_CROP = { w: 809, h: 1438, faceX: 0.43, faceY: 0.38, top: 0 };

/**
 * The hero's cursor-following window onto the glass portrait.
 * It sweeps across once on load, settles on the face, then follows the mouse or finger.
 * The animation loop stops whenever the lens is at rest or the hero is off screen.
 */
export function HeroLens({ children }: { children: ReactNode }) {
  const lensRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = lensRef.current;
    const inner = innerRef.current;
    const reticle = reticleRef.current;
    const hero = lens?.closest<HTMLElement>(".hero");
    if (!lens || !inner || !reticle || !hero) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let size = { width: 0, height: 0, radius: 0 };
    let frame = 0;
    let lastTime = 0;
    let sweepStart = 0;
    let ready = false;
    let visible = true;
    let touched = false;

    const measure = () => {
      size = { width: hero.clientWidth, height: hero.clientHeight, radius: lens.offsetWidth / 2 };
    };
    const wide = window.matchMedia("(min-width: 640px) and (orientation: landscape)");
    /** Where the face lands once the portrait is cropped to fill the hero. */
    const restPoint = () => {
      const crop = wide.matches ? WIDE_CROP : TALL_CROP;
      const scale = Math.max(size.width / crop.w, size.height / crop.h);
      return {
        x: (size.width - crop.w * scale) / 2 + crop.w * scale * crop.faceX,
        y: (size.height - crop.h * scale) * crop.top + crop.h * scale * crop.faceY,
      };
    };

    const paint = () => {
      const x = current.x - size.radius;
      const y = current.y - size.radius;
      lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      inner.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
      reticle.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    };

    const tick = (now: number) => {
      frame = 0;
      let sweeping = false;

      if (!touched) {
        const rest = restPoint();
        const progress = (now - sweepStart) / SWEEP_MS;
        sweeping = progress < 1;
        if (sweeping) {
          const from = size.width * (wide.matches ? 0.15 : 0.1);
          const to = size.width * (wide.matches ? 0.78 : 0.85);
          const eased = 1 - Math.pow(2, -10 * Math.sin(Math.max(progress, 0) * Math.PI));
          target.x = from + (to - from) * eased;
          target.y = rest.y;
        } else {
          Object.assign(target, rest);
        }
      }

      // Same follow speed on 60 Hz and 120 Hz screens.
      const step = 1 - Math.pow(1 - FOLLOW, Math.min((now - lastTime) / 16.67, 4));
      lastTime = now;
      current.x += (target.x - current.x) * step;
      current.y += (target.y - current.y) * step;
      paint();

      const moving = Math.hypot(target.x - current.x, target.y - current.y) > 0.2;
      if (sweeping || moving) run();
    };

    const run = () => {
      if (frame || !ready || !visible || still.matches) return;
      if (performance.now() - lastTime > 100) lastTime = performance.now() - 16.67;
      frame = requestAnimationFrame(tick);
    };

    const pointAt = (clientX: number, clientY: number) => {
      const box = hero.getBoundingClientRect();
      touched = true;
      target.x = clientX - box.left;
      target.y = clientY - box.top;
      run();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "touch") pointAt(e.clientX, e.clientY);
    };
    // Passive listeners: the page always keeps its normal vertical scroll.
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length === 1) pointAt(e.touches[0].clientX, e.touches[0].clientY);
    };

    const start = () => {
      if (ready) return;
      ready = true;
      measure();
      current.x = size.width * (wide.matches ? 0.2 : 0.1);
      current.y = restPoint().y;
      sweepStart = performance.now();
      if (!still.matches) paint();
      lens.dataset.ready = "true";
      reticle.dataset.ready = "true";
      run();
    };

    const onMotionChange = () => {
      lens.style.transform = inner.style.transform = "";
      measure();
      if (!still.matches) {
        paint();
        run();
      }
    };

    const resize = new ResizeObserver(() => {
      measure();
      run();
    });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });

    resize.observe(hero);
    inView.observe(hero);
    hero.addEventListener("pointermove", onPointer, { passive: true });
    hero.addEventListener("touchstart", onTouch, { passive: true });
    hero.addEventListener("touchmove", onTouch, { passive: true });
    still.addEventListener("change", onMotionChange);

    const glass = inner.querySelector("img");
    if (!glass || glass.complete) start();
    else glass.addEventListener("load", start, { once: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      inView.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("touchstart", onTouch);
      hero.removeEventListener("touchmove", onTouch);
      still.removeEventListener("change", onMotionChange);
      glass?.removeEventListener("load", start);
    };
  }, []);

  return (
    <>
      <div ref={lensRef} className="lens" aria-hidden="true">
        <div ref={innerRef} className="lens-inner">
          {children}
        </div>
      </div>
      <div ref={reticleRef} className="reticle" aria-hidden="true" />
    </>
  );
}
