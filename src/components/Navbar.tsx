"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { ACCENT_META, useAccent } from "@/components/AccentProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { TransitionLink } from "@/components/PageTransitionProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [atTop, setAtTop] = useState(true);
  const { activeAccent, lockedAccent, lockAccent, clearPreview } = useAccent();
  const meta = ACCENT_META[activeAccent];

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      setAtTop(window.scrollY < window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const overHero = isHome && atTop;

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 transition-colors duration-200 no-print ${
        overHero
          ? "bg-transparent text-white"
          : "border-b border-border/75 bg-bg/95 text-ink backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <MagneticButton strength={0.22} textStrength={0.11}>
            <TransitionLink
              href="/"
              transitionLabel="Home"
              className={`brand-slide-wrap text-sm sm:text-base font-medium tracking-tight transition-colors ${
                overHero ? "text-white" : "text-ink"
              }`}
            >
              <span className="brand-copyright font-display font-semibold">©</span>
              <span data-magnetic-text className="brand-text-clip font-display font-semibold">
                <span className="brand-prefix whitespace-pre">Built by </span>
                <span className="brand-name relative inline-block">
                  <span>Minsik</span>
                  <span className="brand-last">Kim</span>
                </span>
              </span>
            </TransitionLink>
          </MagneticButton>

          {activeAccent !== "default" && (
            <div
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                overHero
                  ? "bg-black/35 text-white"
                  : "bg-accent-soft text-accent accent-transition"
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>{meta.label}</span>
              {isHome && lockedAccent && (
                <button
                  type="button"
                  onClick={() => {
                    clearPreview();
                    lockAccent(null);
                  }}
                  className="ml-0.5 inline-flex items-center rounded-full p-0.5 hover:opacity-75 cursor-pointer"
                  title="Reset color"
                  aria-label="Reset color"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        <nav
          aria-label="Primary navigation"
          className="nav-dot-nav flex items-center gap-3 sm:gap-6"
        >
          <MagneticButton strength={0.22} textStrength={0.11}>
            <TransitionLink
              href={isHome ? "#work" : "/#work"}
              transitionLabel="Work"
              className={`nav-dot-link py-1 text-xs sm:text-sm font-medium ${
                overHero ? "text-white" : "text-ink"
              }`}
            >
              <span data-magnetic-text>Work</span>
            </TransitionLink>
          </MagneticButton>

          <MagneticButton strength={0.22} textStrength={0.11}>
            <TransitionLink
              href={isHome ? "#about" : "/#about"}
              transitionLabel="About"
              className={`nav-dot-link py-1 text-xs sm:text-sm font-medium ${
                overHero ? "text-white" : "text-ink"
              }`}
            >
              <span data-magnetic-text>About</span>
            </TransitionLink>
          </MagneticButton>

          <MagneticButton strength={0.22} textStrength={0.11}>
            <TransitionLink
              href="/resume"
              transitionLabel="Resume"
              data-active={pathname === "/resume"}
              className={`nav-dot-link py-1 text-xs sm:text-sm font-medium ${
                overHero ? "text-white" : "text-ink"
              }`}
            >
              <span data-magnetic-text>Resume</span>
            </TransitionLink>
          </MagneticButton>

          <div className="pl-1">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
