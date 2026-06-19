"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomeScrollReveals() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    const sections = gsap.utils.toArray<HTMLElement>("[data-home-reveal]");

    media.add("(prefers-reduced-motion: no-preference)", () => {
      sections.forEach((section) => {
        const trigger =
          section.closest<HTMLElement>("[data-home-reveal-trigger]") ??
          section;
        const children = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll("[data-home-reveal-child]"),
        );

        gsap.set(section, { autoAlpha: 0 });
        gsap.set(children, { y: 60 });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger,
            start: "top 85%",
            once: true,
          },
        });

        timeline
          .to(section, { autoAlpha: 1, duration: 0.8 })
          .to(
            children,
            {
              y: 0,
              duration: 0.9,
              stagger: 0.08,
            },
            "<",
          );
      });

      const refreshFrame = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => window.cancelAnimationFrame(refreshFrame);
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(sections, { clearProps: "all" });
      gsap.set("[data-home-reveal-child]", { clearProps: "all" });
    });

    return () => media.revert();
  });

  return null;
}
