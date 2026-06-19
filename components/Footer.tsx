import Link from "next/link";
import { footerLinks } from "@/constants/portfolio";

export function Footer() {
  return (
    <footer
      className="relative mt-section-gap min-h-[620px] w-full overflow-hidden bg-ink-black text-on-primary"
      data-home-reveal-trigger
      id="contact"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_center,white_0.7px,transparent_0.7px)] [background-size:4px_4px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[-128px] text-center font-display-xl text-[220px] font-bold leading-none tracking-[-0.08em] text-white opacity-[0.08] md:text-[420px]">
        AHKIT
      </div>

      <div
        className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-16 px-margin-mobile py-24 md:grid-cols-[1.1fr_0.8fr_0.8fr] md:px-margin-desktop md:py-32"
        data-home-reveal
      >
        <div data-home-reveal-child>
          <h2 className="max-w-[360px] font-headline-lg text-[56px] font-bold leading-[1.02] tracking-[-0.03em] text-white md:text-[64px]">
            Scaling
            <br />
            Start-ups
            <br />
            for Growth.
          </h2>
        </div>

        <div className="pt-2" data-home-reveal-child>
          <h3 className="mb-5 font-body-lg text-[28px] leading-none text-white">
            /Quick links
          </h3>
          <div className="flex max-w-[300px] flex-wrap gap-2.5">
            {footerLinks.map((link) => (
              <Link
                className="rounded-lg bg-white px-4 py-2 font-body-md text-[16px] font-semibold leading-none text-ink-black transition-colors duration-200 hover:bg-accent-red hover:text-white"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-2" data-home-reveal-child>
          <h3 className="mb-6 font-body-lg text-[28px] leading-none text-white">
            /Contact
          </h3>
          <a
            className="font-body-md text-[18px] leading-none text-white transition-colors duration-200 hover:text-accent-red"
            href="mailto:lekiett2201@gmail.com"
          >
            lekiett2201@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
