"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { type Project, projects } from "@/constants/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ArrowOutwardIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="square" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

type ProjectCardVariant = "featured" | "tall" | "normal";

type ProjectCardProps = {
  project: Project;
  variant: ProjectCardVariant;
  className: string;
};

const imageClasses: Record<ProjectCardVariant, string> = {
  featured: "aspect-[16/10] lg:min-h-[420px]",
  tall: "aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:min-h-[420px] lg:flex-1",
  normal: "aspect-[4/3]",
};

const imageSizes: Record<ProjectCardVariant, string> = {
  featured: "(min-width: 1024px) 60vw, (min-width: 768px) 100vw, 100vw",
  tall: "(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw",
  normal: "(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw",
};

function ProjectCard({ project, variant, className }: ProjectCardProps) {
  return (
    <article className={className}>
      <Link
        className="group flex h-full flex-col bg-background neo-brutalism-border transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none"
        href={project.linkSource}
        rel="noreferrer"
        target="_blank"
      >
        <div
          className={`relative overflow-hidden border-b border-ink-black ${imageClasses[variant]} ${project.backgroundClassName}`}
        >
          <Image
            alt={project.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
            fill
            sizes={imageSizes[variant]}
            src={project.image}
          />
        </div>

        <div className="flex items-start justify-between gap-6 p-5 md:p-6">
          <div>
            <h3
              className={`font-body-lg font-bold leading-tight ${
                variant === "featured" ? "text-2xl md:text-3xl" : "text-xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2 font-label-mono text-label-mono text-surface-tint">
              {project.category}
            </p>
          </div>
          <span className="shrink-0" aria-hidden="true">
            <ArrowOutwardIcon />
          </span>
        </div>
      </Link>
    </article>
  );
}

const cardLayouts: Array<{
  className: string;
  variant: ProjectCardVariant;
}> = [
  {
    className: "md:col-span-2 lg:col-span-2 lg:row-span-2",
    variant: "featured",
  },
  {
    className: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
    variant: "tall",
  },
];

export function FeaturedProjects() {
  const sliderPinRef = useRef<HTMLDivElement>(null);
  const sliderViewportRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const featuredProjects = projects.slice(0, 2);
  const sliderProjects = projects.slice(2);

  useGSAP(
    () => {
      const pinContainer = sliderPinRef.current;
      const viewport = sliderViewportRef.current;
      const track = sliderTrackRef.current;

      if (!pinContainer || !viewport || !track) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const getScrollDistance = () =>
          Math.max(1, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinContainer,
            start: "top 15%",
            end: () => `+=${getScrollDistance()}`,
            pin: pinContainer,
            pinType: "transform",
            pinSpacing: true,
            pinReparent: false,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const refreshFrame = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          window.cancelAnimationFrame(refreshFrame);
          tween.kill();
        };
      });

      return () => media.revert();
    },
    { scope: sliderPinRef },
  );

  return (
    <section
      className="px-margin-mobile py-section-gap md:px-margin-desktop"
      data-home-reveal
      id="work"
    >
      <div className="mb-12" data-home-reveal-child>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile leading-tight md:font-headline-lg md:text-headline-lg">
          Featured
          <br />
          Projects
        </h2>
      </div>

      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:items-stretch"
        data-home-reveal-child
      >
        {featuredProjects.map((project, index) => {
          const layout = cardLayouts[index];

          return (
            <ProjectCard
              className={layout.className}
              key={project.title}
              project={project}
              variant={layout.variant}
            />
          );
        })}
      </div>

      <div className="relative z-10 mt-8 w-full" ref={sliderPinRef}>
        <div
          className="w-full overflow-x-hidden py-1 motion-reduce:overflow-x-auto motion-reduce:snap-x motion-reduce:snap-mandatory"
          ref={sliderViewportRef}
        >
          <div
            className="flex w-max gap-6 will-change-transform md:gap-8 motion-reduce:will-change-auto"
            ref={sliderTrackRef}
          >
            {sliderProjects.map((project, index) => (
              <ProjectCard
                className="w-[calc(100vw-40px)] shrink-0 motion-reduce:snap-start md:w-[calc((100vw-192px)/2)] lg:w-[calc((100vw-224px)/3)] xl:w-[calc((1440px-224px)/3)]"
                key={`${project.title}-${index}`}
                project={project}
                variant="normal"
              />
            ))}

            <article className="w-[calc(100vw-40px)] shrink-0 motion-reduce:snap-start md:w-[calc((100vw-192px)/2)] lg:w-[calc((100vw-224px)/3)] xl:w-[calc((1440px-224px)/3)]">
              <Link
                className="group flex h-full min-h-[300px] flex-col justify-between bg-background p-6 neo-brutalism-border transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none md:min-h-[360px]"
                href="https://github.com/ahkiet22"
                rel="noreferrer"
                target="_blank"
              >
                <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold md:font-headline-lg md:text-headline-lg">
                  More
                </span>
                <span className="flex items-end justify-between gap-6 font-label-mono text-label-mono uppercase">
                  Explore GitHub
                  <ArrowOutwardIcon />
                </span>
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
