"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Reveals every [data-reveal] element once it reaches the screen (styles in globals.css).
 * Mounted once in the layout; re-scans when the page changes.
 *
 * It checks positions on scroll instead of using IntersectionObserver alone: when the
 * page jumps (an anchor link like #faq, the End key, a full-page screenshot tool), an
 * element can go from below the screen to above it without ever being "visible", and
 * would then stay hidden. Anything whose top is above the bottom of the screen is shown.
 */
export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    let hidden = Array.from(document.querySelectorAll("[data-reveal]:not([data-shown])"));
    let frame = 0;

    function revealAll() {
      hidden.forEach((el) => (el.dataset.shown = "1"));
      hidden = [];
    }

    function check() {
      frame = 0;
      const line = window.innerHeight * 0.92;
      hidden = hidden.filter((el) => {
        if (el.getBoundingClientRect().top >= line) return true;
        el.dataset.shown = "1";
        return false;
      });
      if (hidden.length === 0) stop();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(check);
    }

    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("beforeprint", revealAll);
      if (frame) cancelAnimationFrame(frame);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("beforeprint", revealAll);
    check();
    return stop;
  }, [pathname]);

  return null;
}

/** The hero's 3D stage: whatever is inside tilts toward the mouse. Touch is ignored. */
export function TiltStage({ className, children }) {
  const ref = useRef(null);

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const box = ref.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    ref.current.style.setProperty("--tilt-y", `${x * 18}deg`);
    ref.current.style.setProperty("--tilt-x", `${-y * 12}deg`);
  }

  function onPointerLeave() {
    ref.current.style.removeProperty("--tilt-y");
    ref.current.style.removeProperty("--tilt-x");
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={className}>
      {children}
    </div>
  );
}
