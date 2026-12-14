"use client";

import { useEffect } from "react";

// Load the enhancements after the HTML cover. Touch scrolling always stays native.
export function CoverMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;
    let generation = 0;
    async function start() {
      const run = ++generation;
      dispose?.();
      dispose = undefined;
      if (!motion.matches) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("lenis")
      ]);
      if (run !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const scroll = window.matchMedia("(pointer: fine)").matches
        ? new Lenis({ lerp: 0.17, anchors: { offset: -76 }, prevent: el => el.matches(".spots-rail-list") })
        : null;
      const tick = (time: number) => scroll?.raf(time * 1000);
      if (scroll) {
        scroll.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }
      const context = gsap.context(() => {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".cover-photo", { scale: 1.04, duration: 1.2 })
          .from(".cover h1 > *", { y: 14, opacity: 0.76, stagger: 0.07, duration: 0.52 }, 0)
          .from(".cover-search, .cover-links", { y: 8, duration: 0.45, stagger: 0.06 }, 0.17);
        document.querySelectorAll<HTMLElement>(".home-edition section:not(.cover)").forEach(section => {
          const items = section.querySelectorAll("h2, .craving-covers a, .spots-rail-list li");
          if (items.length) gsap.from(items, {
            y: 14, duration: 0.48, ease: "power2.out", stagger: 0.045,
            scrollTrigger: { trigger: section, start: "top 93%", once: true }
          });
        });
      });
      void document.fonts.ready.then(() => { if (run === generation) ScrollTrigger.refresh(); });
      dispose = () => {
        context.revert();
        gsap.ticker.remove(tick);
        scroll?.destroy();
      };
    }
    void start();
    motion.addEventListener("change", start);
    return () => {
      generation++;
      motion.removeEventListener("change", start);
      dispose?.();
    };
  }, []);
  return null;
}
