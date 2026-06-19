"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tagline =
  "Turning ideas into production-ready software. From custom CMS platforms and e-commerce solutions to ERP, CRM, and SaaS applications, built for performance, scalability, and long-term growth.";

const words = tagline.split(" ");

export function TaglineSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-tagline-word]",
        { autoAlpha: 0.1 },
        {
          autoAlpha: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="flex justify-center px-margin-mobile py-section-gap text-center md:px-margin-desktop"
      data-home-reveal
      id="writing"
      ref={sectionRef}
    >
      <h2
        className="max-w-4xl font-headline-lg-mobile text-headline-lg-mobile leading-tight md:font-headline-lg md:text-headline-lg"
        data-home-reveal-child
        data-tagline-text
      >
        {words.map((word, index) => (
          <span
            className="inline-block will-change-opacity"
            data-tagline-word
            key={`${word}-${index}`}
          >
            {word}
            {index < words.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </h2>
    </section>
  );
}
