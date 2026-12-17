"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SpinningGlobe() {
  const globeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 720px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions ?? {};
          if (!globeRef.current || !isDesktop || reduceMotion) return;

          gsap.to(globeRef.current, {
            rotate: 90,
            ease: "none",
            scrollTrigger: {
              trigger: "#hero-stage",
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: globeRef }
  );

  return (
    <span
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12"
      aria-hidden="true"
    >
      <div ref={globeRef} className="dennis-globe">
        <div className="dennis-globe-wrap">
          <div className="dennis-globe-circle" />
          <div className="dennis-globe-circle dennis-globe-circle--2" />
          <div className="dennis-globe-circle dennis-globe-circle--3" />
          <div className="dennis-globe-hor" />
          <div className="dennis-globe-hor-mid" />
        </div>
      </div>
    </span>
  );
}
