"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/constants/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  {
    title: "Custom Website Development",
    items: ["Corporate websites", "Business websites", "Personal brands", "Landing pages"],
  },
  {
    title: "E-Commerce Development",
    items: ["Online stores", "Product catalogs", "Payment integration", "Order management"],
  },
  {
    title: "CMS Development",
    items: ["Custom content management systems", "Blog platforms", "Admin panels", "Role-based permissions"],
  },
  {
    title: "ERP & CRM Solutions",
    items: ["Internal management systems", "Customer management", "Workflow automation", "Reporting dashboards"],
  },
  {
    title: "Booking & Reservation Systems",
    items: ["Hotel booking", "Appointment scheduling", "Event registration", "Online reservations"],
  },
  {
    title: "Web Application Development",
    items: ["SaaS platforms", "Business tools", "Custom dashboards", "Client portals"],
  },
];

const processSteps = [
  ["Discovery", "Understanding business goals and requirements."],
  ["Planning", "Creating architecture, wireframes, and project scope."],
  ["Development", "Building frontend, backend, and integrations."],
  ["Testing", "Performance, security, and usability testing."],
  ["Launch", "Deployment and production setup."],
  ["Support", "Maintenance, updates, and improvements."],
];

const stack = [
  ["Frontend", ["Next.js", "React", "TypeScript", "Tailwind CSS"]],
  ["Backend", ["Go", "Node.js", "Strapi CMS", "PostgreSQL","MongoDB", "Redis"]],
  ["Infrastructure", ["Docker", "Linux", "Nginx", "Cloud Deployment"]],
] as const;

const benefits = [
  "Fast communication",
  "Clean and maintainable code",
  "Scalable architecture",
  "SEO-friendly websites",
  "Mobile-first development",
  "Long-term support",
];

const faqs = [
  ["How long does a project take?", "Most projects take between 2 and 12 weeks, depending on scope, content readiness, integrations, and feedback cycles."],
  ["Can you redesign existing websites?", "Yes. I can audit, redesign, or incrementally modernize an existing website while protecting important content and functionality."],
  ["Do you provide hosting support?", "Yes. I can help with deployment, domains, SSL, server configuration, and production hosting setup."],
  ["Do you offer maintenance after launch?", "Yes. Maintenance, monitoring, updates, and ongoing improvements are available by project or recurring arrangement."],
  ["Can you build custom admin dashboards?", "Yes. I build custom dashboards, internal tools, reporting interfaces, and role-based administration systems."],
];

const projectTechnologies: Record<string, string[]> = {
  FastE: ["Next.js", "TypeScript", "Tailwind CSS", "E-Commerce"],
  CoreChain: ["Next.js", "Go", "PostgreSQL", "Redis"],
  "Hotel Management": ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
  Portfolio: ["Next.js", "React", "Tailwind CSS", "GSAP"],
};

const previewProjects = ["FastE", "CoreChain", "Hotel Management", "Portfolio"]
  .map((title) => projects.find((project) => project.title === title))
  .filter((project) => project !== undefined);

const projectEmail =
  "mailto:lekiett2201@gmail.com?subject=New%20Project%20Inquiry";
const callEmail =
  "mailto:lekiett2201@gmail.com?subject=Project%20Consultation&body=Hi%20Kiet%2C%20I%27d%20like%20to%20schedule%20a%20call%20about...";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="square" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function SectionHeading({ eyebrow, children, inverse = false }: { eyebrow: string; children: React.ReactNode; inverse?: boolean }) {
  return (
    <div className="mb-12 md:mb-16" data-reveal>
      <p className={`mb-4 font-label-mono text-label-mono uppercase ${inverse ? "text-white/60" : "text-surface-tint"}`}>/{eyebrow}</p>
      <h2 className="max-w-3xl font-headline-lg-mobile text-[44px] font-bold leading-[0.98] tracking-[-0.03em] md:font-headline-lg md:text-[72px]">
        {children}
      </h2>
    </div>
  );
}

function ActionLink({ children, href, light = false }: { children: React.ReactNode; href: string; light?: boolean }) {
  return (
    <Link
      className={`group inline-flex min-h-12 items-center justify-between gap-6 border-2 px-5 py-3 font-label-mono text-label-mono uppercase transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none ${
        light ? "border-white bg-white text-ink-black focus-visible:outline-white" : "border-ink-black bg-[#f2d20a] text-ink-black focus-visible:outline-ink-black"
      }`}
      href={href}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
        <ArrowIcon />
      </span>
    </Link>
  );
}

export function ServicesPage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from("[data-services-hero]", { autoAlpha: 0, y: 48, duration: 0.9, stagger: 0.12 })
          .from("[data-services-orbit]", { autoAlpha: 0, scale: 0.75, rotate: -12, duration: 0.7 }, "-=0.5");

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            autoAlpha: 0,
            y: 36,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(element, { yPercent: -4 }, {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.8 },
          });
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-services-hero], [data-services-orbit], [data-reveal], [data-parallax]", { clearProps: "all" });
      });

      return () => media.revert();
    },
    { scope: pageRef },
  );

  return (
    <main className="mx-auto max-w-[1440px] overflow-hidden" ref={pageRef}>
      <section className="relative grid min-h-screen grid-cols-1 items-end gap-10 px-margin-mobile pb-20 pt-40 md:grid-cols-12 md:px-margin-desktop md:pb-28 md:pt-48">
        <div className="relative z-10 md:col-span-9">
          <p className="mb-6 font-label-mono text-label-mono uppercase text-surface-tint" data-services-hero>/Development services</p>
          <h1 className="max-w-5xl font-display-xl-mobile text-[60px] font-bold leading-[0.88] tracking-[-0.045em] sm:text-[76px] md:font-display-xl md:text-[116px] lg:text-[144px]" data-services-hero>
            Websites Built for <span className="text-[#00664f]">Growth, Performance,</span> and Results
          </h1>
        </div>
        <div className="relative z-10 md:col-span-5 md:col-start-8" data-services-hero>
          <p className="mb-8 font-body-lg text-body-lg text-surface-tint">
            I help businesses, startups, and entrepreneurs build fast, scalable, and conversion-focused digital products.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ActionLink href={projectEmail}>Start a Project</ActionLink>
            <ActionLink href="/#work">View My Work</ActionLink>
          </div>
        </div>
        <div className="absolute right-[8%] top-32 h-28 w-28 rotate-12 border-2 border-ink-black bg-[#f2d20a] md:h-44 md:w-44" data-services-orbit />
      </section>

      <section className="px-margin-mobile py-section-gap md:px-margin-desktop">
        <SectionHeading eyebrow="Services">Digital products built around your business</SectionHeading>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article className="group flex min-h-[340px] flex-col justify-between bg-background p-6 neo-brutalism-border transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none md:p-8" data-reveal key={service.title}>
              <div className="flex items-start justify-between gap-6">
                <span className="font-label-mono text-label-mono">{String(index + 1).padStart(2, "0")}</span>
                <span className="h-3 w-3 bg-[#f2d20a] outline outline-1 outline-ink-black transition-transform duration-300 group-hover:rotate-45 motion-reduce:transform-none" />
              </div>
              <div>
                <h3 className="mb-6 font-headline-lg-mobile text-[34px] font-bold leading-none">{service.title}</h3>
                <ul className="space-y-2 font-body-md text-body-md text-surface-tint">
                  {service.items.map((item) => <li key={item}>— {item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#003f2f] px-margin-mobile py-section-gap text-white md:px-margin-desktop">
        <SectionHeading eyebrow="Process" inverse>A clear path from idea to launch</SectionHeading>
        <ol className="grid grid-cols-1 border-t border-white/50 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map(([title, description], index) => (
            <li className="border-b border-white/50 p-6 md:min-h-[230px] md:border-r md:p-8" data-reveal key={title}>
              <span className="font-label-mono text-label-mono text-[#f2d20a]">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mb-4 mt-12 font-headline-lg-mobile text-[36px] font-bold leading-none">{title}</h3>
              <p className="max-w-xs font-body-md text-body-md text-white/70">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-margin-mobile py-section-gap md:px-margin-desktop">
        <SectionHeading eyebrow="Technology">A dependable, modern stack</SectionHeading>
        <div className="divide-y divide-ink-black border-y border-ink-black">
          {stack.map(([group, technologies]) => (
            <div className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[0.7fr_1.3fr] md:items-center md:py-10" data-reveal key={group}>
              <h3 className="font-headline-lg-mobile text-[38px] font-bold">{group}</h3>
              <div className="flex flex-wrap gap-3">
                {technologies.map((technology) => <span className="border border-ink-black bg-surface-container-low px-4 py-2 font-label-mono text-label-mono" key={technology}>{technology}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-12 px-margin-mobile py-section-gap md:grid-cols-12 md:px-margin-desktop">
        <div className="md:col-span-5"><SectionHeading eyebrow="Why me">A development partner, not just a vendor</SectionHeading></div>
        <ul className="border-t border-ink-black md:col-span-6 md:col-start-7">
          {benefits.map((benefit, index) => (
            <li className="flex items-center gap-5 border-b border-ink-black py-6 font-body-lg text-xl font-bold" data-reveal key={benefit}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#f2d20a] font-label-mono text-xs neo-brutalism-border">{String(index + 1).padStart(2, "0")}</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      <section className="px-margin-mobile py-section-gap md:px-margin-desktop">
        <SectionHeading eyebrow="Selected work">Products designed to perform in the real world</SectionHeading>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {previewProjects.map((project) => (
            <article className="group neo-brutalism-border" data-reveal key={project.title}>
              <div className={`relative aspect-[16/10] overflow-hidden border-b border-ink-black ${project.backgroundClassName}`}>
                <div className="absolute -inset-[4%]" data-parallax>
                  <Image alt={project.alt} className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" fill sizes="(min-width: 768px) 50vw, 100vw" src={project.image} />
                </div>
              </div>
              <div className="p-5 md:p-7">
                <p className="mb-2 font-label-mono text-label-mono uppercase text-surface-tint">{project.category}</p>
                <h3 className="mb-5 font-headline-lg-mobile text-[38px] font-bold leading-none">{project.title}</h3>
                <div className="mb-7 flex flex-wrap gap-2">
                  {projectTechnologies[project.title].map((technology) => <span className="border border-ink-black px-3 py-1 font-label-mono text-xs" key={technology}>{technology}</span>)}
                </div>
                <Link className="inline-flex items-center gap-3 border-b-2 border-ink-black pb-1 font-label-mono text-label-mono uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={project.linkSource} rel="noreferrer" target="_blank">View Project <ArrowIcon /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-12 px-margin-mobile py-section-gap md:grid-cols-12 md:px-margin-desktop">
        <div className="md:col-span-5"><SectionHeading eyebrow="FAQ">Answers before we get started</SectionHeading></div>
        <div className="border-t border-ink-black md:col-span-6 md:col-start-7">
          {faqs.map(([question, answer]) => (
            <details className="group border-b border-ink-black" data-reveal key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-body-lg text-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                {question}<span className="text-2xl transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="max-w-xl pb-6 font-body-md text-body-md text-surface-tint">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-margin-mobile mb-section-gap bg-ink-black px-6 py-20 text-white md:mx-margin-desktop md:px-16 md:py-28" data-reveal>
        <p className="mb-5 font-label-mono text-label-mono uppercase text-[#f2d20a]">/Start a project</p>
        <h2 className="max-w-4xl font-display-xl-mobile text-[58px] font-bold leading-[0.9] tracking-[-0.04em] md:font-display-xl md:text-[112px]">Let&apos;s Build Something Great Together</h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">
          <p className="max-w-xl font-body-lg text-body-lg text-white/70">Whether you need a business website, e-commerce platform, custom CMS, ERP, CRM, or SaaS application, I&apos;m ready to help bring your ideas to life.</p>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-self-end">
            <ActionLink href={projectEmail} light>Contact Me</ActionLink>
            <ActionLink href={callEmail} light>Schedule a Call</ActionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
