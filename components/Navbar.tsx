"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const headerLinks = [
  { label: "About Us", href: "/#writing" },
  { label: "Services", href: "/services" },
  { label: "Works", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

const menuLinks = [
  { label: "About", href: "/#writing" },
  { label: "Services", href: "/services" },
  { label: "Works", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
  { label: "Blog", href: "/blog" },
];

function EllipsisIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"EN" | "VI">("EN");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 flex w-full justify-center overflow-visible px-margin-mobile pt-3 ${pathname === "/" ? "opacity-0" : "opacity-100"}`}
      data-site-header
    >
      <div className="flex h-[72px] w-max min-w-max items-center gap-2.5 rounded-full bg-[#003f2f] p-2 text-[#003f2f] shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
        <Link
          aria-label="Home"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f2d20a] text-[#003f2f] transition-transform duration-200 hover:scale-95"
          href="/"
        >
          <Image
            alt="daisy"
            className="h-8 w-8"
            height={32}
            src="/daisy.webp"
            width={32}
          />
        </Link>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2.5 md:flex">
            {headerLinks.map((link) => (
              <Link
                className="flex h-12 min-w-[112px] items-center justify-center whitespace-nowrap rounded-full bg-white px-5 font-body-md text-[20px] font-semibold leading-none text-[#003f2f] transition-colors duration-200 hover:bg-[#f2d20a]"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="relative" ref={menuRef}>
            <button
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              aria-label="Open navigation menu"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#003f2f] transition-colors duration-200 hover:bg-[#f2d20a] active:bg-[#f2d20a]"
              onClick={() => setIsMenuOpen((current) => !current)}
              type="button"
            >
              <EllipsisIcon />
            </button>

            <div
              className={`absolute right-0 top-[calc(100%+0.75rem)] w-48 overflow-hidden rounded-2xl bg-white p-2 text-[#003f2f] shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-all duration-200 ease-out ${
                isMenuOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-2 opacity-0"
              }`}
              role="menu"
            >
              {menuLinks.map((link) => (
                <Link
                  className="block rounded-xl px-4 py-3 font-body-md text-[18px] font-semibold leading-none transition-colors duration-200 hover:bg-[#f2d20a] active:bg-[#f2d20a]"
                  href={link.href}
                  key={link.label}
                  onClick={() => setIsMenuOpen(false)}
                  role="menuitem"
                >
                  {link.label}
                </Link>
              ))}
              <div
                className="mt-1 flex items-center justify-between gap-2 rounded-xl px-4 py-3"
                role="group"
                aria-label="Language switcher"
              >
                <div className="flex rounded-full bg-[#003f2f]/10 p-1">
                  {(["EN", "VI"] as const).map((option) => (
                    <button
                      aria-pressed={language === option}
                      className={`h-8 rounded-full px-3 font-body-md text-[14px] font-semibold leading-none transition-colors duration-200 ${
                        language === option
                          ? "bg-[#f2d20a] text-[#003f2f]"
                          : "text-[#003f2f] hover:bg-white"
                      }`}
                      key={option}
                      onClick={() => setLanguage(option)}
                      type="button"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
