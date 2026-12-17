"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { LiquidButton } from "@/components/MagneticButton";
import { PROFILE } from "@/data/profile";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer({
  topBgClass = "bg-bg",
  className = "mt-16",
}: {
  topBgClass?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const curveRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions ?? {};
          if (!footerRef.current || !curveRef.current || reduceMotion) return;

          gsap.fromTo(
            curveRef.current,
            { height: isDesktop ? 120 : 68 },
            {
              height: isDesktop ? 28 : 18,
              ease: "none",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer ref={footerRef} className={`${className} bg-[#1C1D20] text-white no-print`}>
      {/* Dennis Snellenberg curved dome scroll transition into dark footer */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden bg-[#1C1D20]"
      >
        <div
          ref={curveRef}
          className={`relative -left-[10%] h-14 w-[120%] rounded-b-[50%] ${topBgClass} shadow-[0_28px_45px_rgba(0,0,0,0.22)] md:h-22`}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-2">
          <h2 className="font-display text-4xl font-medium tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&apos;s work together
          </h2>
        </div>

        {/* Dennis-style divider with straddling Magnetic + Liquid Fill Orb CTA */}
        <div className="relative my-14 flex items-center justify-end sm:my-16">
          <div className="h-px w-full bg-white/15" />
          <div className="absolute right-4 sm:right-12">
            <LiquidButton
              type="button"
              onClick={handleCopy}
              strength={0.42}
              textStrength={0.22}
              className="h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-white text-sm font-semibold text-[#1C1D20] shadow-lg"
              textClassName="group-hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Get in touch
                </>
              )}
            </LiquidButton>
          </div>
        </div>

        {/* Liquid-fill contact & route pills */}
        <div className="mt-20 flex flex-wrap items-center gap-3">
          <LiquidButton
            type="button"
            onClick={handleCopy}
            strength={0.24}
            textStrength={0.12}
            className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-transparent"
            textClassName="group-hover:text-white"
          >
            {copied ? "Copied email!" : PROFILE.email}
          </LiquidButton>

          <LiquidButton
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.24}
            textStrength={0.12}
            className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-transparent"
            textClassName="group-hover:text-white"
          >
            GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </LiquidButton>

          <LiquidButton
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.24}
            textStrength={0.12}
            className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-transparent"
            textClassName="group-hover:text-white"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </LiquidButton>

          <LiquidButton
            href="/resume"
            transitionLabel="Resume"
            strength={0.24}
            textStrength={0.12}
            className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-transparent"
            textClassName="group-hover:text-white"
          >
            Resume
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </LiquidButton>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60">
          <span>Minsik Kim</span>
          <span>Toronto, ON · Canada</span>
        </div>
      </div>
    </footer>
  );
}
