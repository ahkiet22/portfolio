"use client";

import { type SVGProps, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function SparkIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
    </svg>
  );
}

function BoltIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
    </svg>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const header = document.querySelector("[data-site-header]");
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline
        .set(header, { autoAlpha: 0, y: -16 })
        .set("[data-hero-title-line]", {
          yPercent: 110,
          autoAlpha: 0,
          filter: "blur(18px)",
          // scale: 1.01,
        })
        .set("[data-hero-icon]", { autoAlpha: 0, scale: 0.75, rotate: -8 })
        .set("[data-hero-image]", { autoAlpha: 0, scale: 0.94 })
        .set("[data-hero-meta]", { autoAlpha: 0, y: 16 })
        .to("[data-hero-title-line]", {
          yPercent: 0,
          duration: 2.5,
          autoAlpha: 1,
          stagger: 0.16,
          filter: "blur(0px)",
          // scale: 1,
        })
        .to(header, {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
        })
        .to("[data-hero-icon]", {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "back.out(1.8)",
        })
        .to(
          "[data-hero-image]",
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.95,
          },
          "-=0.55",
        )
        .to(
          "[data-hero-meta]",
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
          },
          "-=0.2",
        );
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const motionElement = sectionRef.current?.querySelector<HTMLElement>(
        "[data-nft-motion]",
      );
      const introSection = document.querySelector<HTMLElement>(
        "[data-intro-section]",
      );
      const target = document.querySelector<HTMLElement>("[data-nft-target]");

      if (!motionElement || !introSection || !target) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const getTransform = () => {
          const sourceRect = motionElement.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          const currentScale = gsap.getProperty(motionElement, "scale") as number;
          const currentX = gsap.getProperty(motionElement, "x") as number;
          const currentY = gsap.getProperty(motionElement, "y") as number;
          const unscaledWidth = sourceRect.width / (currentScale || 1);
          const sourceCenterX =
            sourceRect.left + sourceRect.width / 2 - currentX;
          const sourceCenterY =
            sourceRect.top + sourceRect.height / 2 - currentY;

          return {
            x:
              targetRect.left +
              targetRect.width / 2 -
              sourceCenterX,
            y:
              targetRect.top +
              targetRect.height / 2 -
              sourceCenterY,
            scale: targetRect.width / unscaledWidth,
          };
        };

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: introSection,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(motionElement, {
          x: () => getTransform().x,
          y: () => getTransform().y,
          scale: () => getTransform().scale,
          ease: "none",
        });

        return () => timeline.kill();
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="relative flex min-h-screen flex-col overflow-hiddenpx-margin-mobile pt-28 md:px-margin-desktop"
      ref={sectionRef}
    >
      <div className="relative z-10 mx-auto mt-[16vh] w-full max-w-[1120px] md:mt-[22vh] xl:max-w-[1260px]">
        <SparkIcon
          className="absolute -left-2 -top-8 h-14 w-14 rotate-12 text-primary drop-shadow-[2px_3px_0_rgba(112,72,255,0.45)] md:-left-20 md:-top-12 md:h-24 md:w-24 xl:-left-28"
          data-hero-icon
        />
        <BoltIcon
          className="absolute -right-2 bottom-0 h-14 w-14 rotate-12 text-primary drop-shadow-[-3px_4px_0_rgba(112,72,255,0.45)] md:-right-20 md:-bottom-8 md:h-24 md:w-24 xl:-right-28"
          data-hero-icon
        />

        <h1 className="text-center font-display-xl-mobile text-[68px] font-bold leading-[0.86] mix-blend-difference md:font-display-xl md:text-[156px] xl:text-[200px] dark:text-white">
          <span className="block overflow-hidden text-primary">
            <span className="block will-change-transform" data-hero-title-line>
              SOFTWARE
            </span>
          </span>
          <span className="block overflow-hidden text-primary/70">
            <span className="block will-change-transform" data-hero-title-line>
              ENGINEER
            </span>
          </span>
        </h1>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 w-44 -translate-x-1/2 transform-gpu will-change-transform md:w-[200px]"
        data-nft-motion
      >
        <div data-hero-image>
          <Image
            alt="A striking portrait of a male software engineer against a vibrant, solid red background. He is wearing glasses and a dark hoodie, partially obscured by shadows, creating a high-contrast, moody neo-brutalist aesthetic."
            className="h-auto w-full rounded-t-lg object-cover neo-brutalism-border"
            height={576}
            priority
            src="/avatar-nft.webp"
            width={384}
          />
        </div>
      </div>

      <div
        className="relative z-10 mt-auto flex items-end justify-between pb-0"
        data-hero-meta
      >
        <span className="font-headline-lg-mobile text-[56px] font-bold leading-none md:font-headline-lg md:text-[64px]">
          ©2026
        </span>
        <span className="max-w-[180px] text-right font-label-mono text-label-mono uppercase md:max-w-none">
          /AHKIT
        </span>
      </div>
    </section>
  );
}
