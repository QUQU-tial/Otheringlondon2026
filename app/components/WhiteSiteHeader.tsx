"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { SITE_LOGO_HEIGHT } from "../lib/activity-areas";

const navStyle: CSSProperties = {
  fontFamily: "var(--font-inter)",
  fontSize: "clamp(16px, 1.25vw, 18px)",
  fontWeight: 500,
  lineHeight: 1.5,
  letterSpacing: "-0.01em",
};

type WhiteSiteHeaderProps = {
  current?: "artists";
};

export function WhiteSiteHeader({ current }: WhiteSiteHeaderProps) {
  return (
    <header
      className="panel-column-header sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-white/15 bg-black px-[36px]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <Link
        href="/"
        className="inline-flex items-center transition-opacity hover:opacity-80"
        aria-label="Home"
      >
        <img
          src="/othering-logo.png"
          alt="Festival logo"
          className="block w-auto"
          style={{ height: SITE_LOGO_HEIGHT }}
        />
      </Link>
      <nav className="flex items-center gap-[24px]">
        <Link
          href="/submit"
          className="text-white transition-opacity hover:opacity-70"
          style={navStyle}
        >
          Become a partner
        </Link>
        {current !== "artists" ? (
          <Link
            href="/artists"
            className="text-white transition-opacity hover:opacity-70"
            style={navStyle}
          >
            Artists
          </Link>
        ) : null}
        <Link
          href="/"
          className="text-[#9A9A9A] transition-opacity hover:opacity-70"
          style={navStyle}
        >
          Back to workspace
        </Link>
      </nav>
    </header>
  );
}
