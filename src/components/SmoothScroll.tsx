import { useEffect } from "react";

/**
 * Smooth, dampened wheel-scroll. Reduces scroll speed and lerps
 * towards the target so the page glides instead of jumping.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Disable on touch devices — they already have native momentum.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let active = false;

    const SPEED = 0.28; // <1 = slower than native
    const EASE = 0.055; // smaller = smoother / slower

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // allow pinch-zoom
      e.preventDefault();
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + e.deltaY * SPEED));
      if (!active) {
        active = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        active = false;
        window.scrollTo(0, current);
        return;
      }
      window.scrollTo(0, current);
      raf = requestAnimationFrame(tick);
    };

    const syncOnExternalScroll = () => {
      if (!active) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", syncOnExternalScroll);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", syncOnExternalScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
