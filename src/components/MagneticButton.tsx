"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TransitionLink } from "@/components/PageTransitionProvider";

gsap.registerPlugin(useGSAP);

export function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  textStrength = 0.18,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  textStrength?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    (_context, contextSafe) => {
      const el = containerRef.current;
      if (!el || !contextSafe) return;

      const textEl = el.querySelector<HTMLElement>("[data-magnetic-text]");
      const mm = gsap.matchMedia();

      mm.add(
        {
          canHover: "(hover: hover) and (pointer: fine)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { canHover, reduceMotion } = ctx.conditions ?? {};
          if (!canHover || reduceMotion) return;

          const xTo = gsap.quickTo(el, "x", {
            duration: 0.9,
            ease: "power4.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.9,
            ease: "power4.out",
          });
          const xTextTo = textEl
            ? gsap.quickTo(textEl, "x", { duration: 0.9, ease: "power4.out" })
            : null;
          const yTextTo = textEl
            ? gsap.quickTo(textEl, "y", { duration: 0.9, ease: "power4.out" })
            : null;

          const xReset = gsap.quickTo(el, "x", {
            duration: 1.15,
            ease: "elastic.out(1, 0.35)",
          });
          const yReset = gsap.quickTo(el, "y", {
            duration: 1.15,
            ease: "elastic.out(1, 0.35)",
          });
          const xTextReset = textEl
            ? gsap.quickTo(textEl, "x", { duration: 1.15, ease: "elastic.out(1, 0.35)" })
            : null;
          const yTextReset = textEl
            ? gsap.quickTo(textEl, "y", { duration: 1.15, ease: "elastic.out(1, 0.35)" })
            : null;

          const onMove = contextSafe((e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const relX = e.clientX - (rect.left + rect.width / 2);
            const relY = e.clientY - (rect.top + rect.height / 2);
            xTo(relX * strength);
            yTo(relY * strength);
            xTextTo?.(relX * textStrength);
            yTextTo?.(relY * textStrength);
          });

          const onLeave = contextSafe(() => {
            xReset(0);
            yReset(0);
            xTextReset?.(0);
            yTextReset?.(0);
          });

          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);

          return () => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

export function LiquidButton({
  children,
  href,
  transitionLabel,
  target,
  rel,
  onClick,
  type = "button",
  fillColor = "var(--btn-fill)",
  strength = 0.4,
  textStrength = 0.2,
  className = "",
  wrapperClassName = "",
  textClassName = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  transitionLabel?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  fillColor?: string;
  strength?: number;
  textStrength?: number;
  className?: string;
  wrapperClassName?: string;
  textClassName?: string;
  ariaLabel?: string;
}) {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const container = triggerRef.current;
      const host = container?.querySelector<HTMLElement>("a, button");
      const fill = fillRef.current;
      if (!container || !host || !fill || !contextSafe) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          canHover: "(hover: hover) and (pointer: fine)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { canHover, reduceMotion } = ctx.conditions ?? {};
          if (!canHover || reduceMotion) return;

          gsap.set(fill, { y: 0, yPercent: 85, opacity: 1 });

          const onEnter = contextSafe(() => {
            gsap.fromTo(
              fill,
              { y: 0, yPercent: 85, opacity: 1 },
              {
                y: 0,
                yPercent: 0,
                duration: 0.52,
                ease: "power2.inOut",
                overwrite: "auto",
              }
            );
          });

          const onLeave = contextSafe(() => {
            gsap.to(fill, {
              y: 0,
              yPercent: -85,
              duration: 0.52,
              ease: "power2.inOut",
              overwrite: "auto",
            });
          });

          host.addEventListener("mouseenter", onEnter);
          host.addEventListener("mouseleave", onLeave);

          return () => {
            host.removeEventListener("mouseenter", onEnter);
            host.removeEventListener("mouseleave", onLeave);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: triggerRef }
  );

  const innerContent = (
    <>
      <span
        ref={fillRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -left-1/4 h-[200%] w-[150%] rounded-full"
        style={{ backgroundColor: fillColor, opacity: 0 }}
      />
      <span
        data-magnetic-text
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 transition-colors duration-300 ${textClassName}`}
      >
        {children}
      </span>
    </>
  );

  const baseClass = `group relative inline-flex items-center justify-center overflow-hidden cursor-pointer ${className}`;

  return (
    <div ref={triggerRef} className="inline-block">
      <MagneticButton
        strength={strength}
        textStrength={textStrength}
        className={wrapperClassName}
      >
      {href && transitionLabel ? (
        <TransitionLink
          href={href}
          transitionLabel={transitionLabel}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {innerContent}
        </TransitionLink>
      ) : href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {innerContent}
        </button>
      )}
      </MagneticButton>
    </div>
  );
}
