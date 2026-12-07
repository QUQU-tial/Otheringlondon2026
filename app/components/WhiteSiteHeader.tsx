"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { SITE_LOGO_HEIGHT } from "../lib/activity-areas";

const navStyle: CSSProperties = {
  fontFamily: "var(--font-inter)",
  fontWeight: 500,
  lineHeight: 1.5,
  letterSpacing: "-0.01em",
};export function WhiteSiteHeader(_props: { current?: "artists" }) {
  return (
    <header
      className="site-topbar panel-column-header sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b border-white/15 bg-black"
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
      <nav className="flex shrink-0 items-center gap-3 min-[640px]:gap-[24px]">
        <Link
          href="/submit"
          className="whitespace-nowrap text-[12px] text-white transition-opacity hover:opacity-70 min-[640px]:text-[16px]"
          style={navStyle}
        >
          <span className="min-[640px]:hidden">Partner</span>
          <span className="hidden min-[640px]:inline">Become a partner</span>
        </Link>
        <Link
          href="/"
          className="whitespace-nowrap text-[12px] text-[#9A9A9A] transition-opacity hover:opacity-70 min-[640px]:text-[16px]"
          style={navStyle}
        >
          <span className="min-[640px]:hidden">Home</span>
          <span className="hidden min-[640px]:inline">Back to workspace</span>
        </Link>
      </nav>
    </header>
  );
}
