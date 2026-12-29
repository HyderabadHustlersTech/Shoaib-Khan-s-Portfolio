"use client";

import { socials, developerCredit } from "@/lib/content";
import { scrollToTop } from "@/lib/lenis";
import { LinkedIn, Instagram, ArrowDown } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-deep">
      <div className="mx-auto max-w-[1400px] px-5 pb-6 pt-16 sm:px-8 sm:pt-20">
        {/* Giant wordmark */}
        <button
          onClick={scrollToTop}
          className="group block w-full text-left"
          aria-label="Shoaib Khan, back to top"
        >
          <span className="block font-display text-[clamp(3rem,16vw,12rem)] font-extrabold uppercase leading-[0.8] tracking-tighter">
            <span className="text-cream">Shoaib</span>{" "}
            <span className="text-gold">Khan</span>
          </span>
        </button>

        <div className="mt-12 flex flex-col gap-8 border-t border-line pt-8">
          {/* socials + copyright */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cursor-hover
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <LinkedIn className="h-5 w-5" />
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-cursor-hover
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-cream">
              © {Math.max(2027, new Date().getFullYear())} Shoaib Khan, Hyderabad, India
            </p>
          </div>

          {/* developer credit in the centre, back to top in the lower right corner */}
          <div className="flex items-center justify-between gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr]">
            <p className="flex items-center gap-x-3 text-sm text-cream-dim sm:col-start-2 sm:gap-x-4 sm:text-lg">
              {developerCredit.prefix}
              <a
                href={developerCredit.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={developerCredit.name}
                className="shrink-0 opacity-90 transition-opacity hover:opacity-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={developerCredit.logo} alt={developerCredit.name} width={104} height={60} loading="lazy" className="h-12 w-auto" />
              </a>
            </p>
            <button
              onClick={scrollToTop}
              data-cursor-hover
              aria-label="Back to top"
              className="group flex shrink-0 items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-cream-dim transition-colors hover:text-gold sm:col-start-3 sm:justify-self-end"
            >
              <span className="hidden md:inline">Back to top</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors group-hover:border-gold">
                <ArrowDown className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
