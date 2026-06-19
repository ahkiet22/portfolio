import Image from "next/image";
import Link from "next/link";

function ArrowOutwardIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="square" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function IntroSection() {
  return (
    <section
      className="grid grid-cols-1 gap-gutter px-margin-mobile py-section-gap md:grid-cols-12 md:px-margin-desktop"
      data-home-reveal
      data-intro-section
    >
      <div className="mb-gutter md:col-span-12" data-home-reveal-child>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg">
          Hey!
        </h2>
      </div>

      <div
        className="md:col-span-5 md:col-start-1 lg:col-span-4"
        data-home-reveal-child
      >
        <p className="mb-6 font-body-lg text-body-lg">
          I’m Kiet, a Software Developer based in Ho Chi Minh City, Vietnam. I
          build modern web applications with a focus on clean UI, fast
          performance, and scalable architecture.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto aspect-[2/3] w-36 self-center sm:w-40 md:col-span-2 md:col-start-6 md:row-start-2 md:w-full md:max-w-[180px] lg:col-span-2 lg:col-start-6"
        data-nft-target
      >
        <Image
          alt=""
          className="hidden h-full w-full rounded-lg object-cover neo-brutalism-border motion-reduce:block"
          height={576}
          src="/avatar-nft.webp"
          width={384}
        />
      </div>

      <div
        className="flex flex-col gap-6 md:col-span-5 md:col-start-8 md:row-start-2 lg:col-span-5"
        data-home-reveal-child
      >
        <p className="font-body-md text-body-md">
          I specialize in Next.js, TypeScript, React, Tailwind CSS, Go,
          PostgreSQL, Redis, and Docker. I have experience building custom CMS
          platforms, e-commerce applications, ERP and CRM systems, booking
          platforms, SaaS products, admin dashboards, and business automation
          tools.
        </p>
        <p className="font-body-md text-body-md">
          My work focuses on delivering scalable, high-performance, and
          user-friendly solutions, from modern frontend experiences to robust
          backend services and APIs.
        </p>
        <div>
          <Link
            className="inline-flex items-center gap-2 border-b-2 border-primary pb-1 font-label-mono text-label-mono uppercase transition-colors hover:border-accent-red hover:text-accent-red"
            href="#contact"
          >
            Get Started <ArrowOutwardIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
