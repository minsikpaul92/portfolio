"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useAccent } from "@/components/AccentProvider";
import type { CapabilityLens } from "@/data/lenses";
import type { ProjectItem } from "@/data/projects";

const CATEGORY_LABEL: Record<ProjectItem["category"], string> = {
  work: "Work",
  hackathon: "Hackathon",
  project: "Project",
};

export function ProjectCardTile({
  project,
  activeLens,
  index = 0,
  isActive = false,
  dimmed = false,
  priority = false,
  className = "",
  onCardHoverStart,
  onCardHoverEnd,
}: {
  project: ProjectItem;
  activeLens: CapabilityLens;
  index?: number;
  isActive?: boolean;
  dimmed?: boolean;
  priority?: boolean;
  className?: string;
  onCardHoverStart?: (project: ProjectItem) => void;
  onCardHoverEnd?: () => void;
}) {
  const { previewAccent, clearPreview } = useAccent();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const href =
    project.slug === "leadmanager" ? "/work/leadmanager" : `/projects/${project.slug}`;
  const isOdd = index % 2 === 1;
  const chapterNumber = String(index + 1).padStart(2, "0");

  // Scope each chapter's own high-contrast ink & accent palette directly so it stays sharp
  // across the continuous light-to-dark multi-stop oklab gradient canvas.
  const chapterVars = {
    "--ink": project.theme.pageInk,
    "--ink-secondary": project.theme.pageInkSecondary,
    "--ink-muted": project.theme.pageInkMuted,
    "--surface": project.theme.pageSurface,
    "--border": project.theme.pageBorder,
    "--border-strong": project.theme.pageBorderStrong,
    "--accent": project.theme.pageAccent,
    "--accent-soft": project.theme.pageAccentSoft,
    "--accent-on": project.theme.pageAccentOn,
  } as React.CSSProperties;

  const handleEnter = () => {
    setHovered(true);
    previewAccent(project.accentKey);
    onCardHoverStart?.(project);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    clearPreview();
    onCardHoverEnd?.();
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <article
      data-project-chapter
      data-slug={project.slug}
      style={chapterVars}
      className={`py-16 sm:py-20 lg:py-28 transition-opacity duration-400 ${
        dimmed ? "lg:opacity-25" : "opacity-100"
      } ${className}`}
    >
      <Link
        href={href}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 focus:outline-none"
      >
        {/* VISUAL STUDIO MAT STAGE (alternates left / right on desktop) */}
        <div className={`lg:col-span-7 ${isOdd ? "lg:order-2" : "lg:order-1"}`}>
          <div
            className={`stage-morph relative overflow-hidden rounded-3xl border p-3.5 sm:p-5 lg:p-6 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:-translate-y-1.5 group-hover:shadow-2xl motion-reduce:transform-none ${
              isActive
                ? "border-accent/45 shadow-xl"
                : "border-border/80 shadow-md"
            }`}
            style={{
              background: `color-mix(in srgb, ${project.theme.pageAccent} 14%, var(--surface))`,
            }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface shadow-[0_14px_34px_rgba(0,0,0,0.12)]">
              <div className="chapter-parallax-media relative h-[112%] -top-[6%] w-full">
                <Image
                  src={project.coverImage}
                  alt={`${project.title}: ${project.subtitle}`}
                  fill
                  priority={priority}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {project.hoverVideo && (
                <video
                  ref={videoRef}
                  src={project.hoverVideo}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                    hovered ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}

              {/* Subtle mobile & keyboard view pill (desktop pointer uses GSAP View orb) */}
              <span className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-surface/92 px-3 py-1 text-xs font-semibold text-ink opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:hidden lg:group-focus-visible:opacity-100">
                Open
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </span>

              {/* Bottom brand accent sweep bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                style={{ backgroundColor: project.theme.pageAccent }}
              />
            </div>
          </div>
        </div>

        {/* EDITORIAL STORY COLUMN WITH PARALLAX WATERMARK INDEX */}
        <div
          className={`relative space-y-4 lg:col-span-5 ${
            isOdd ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
          }`}
        >
          <span
            aria-hidden="true"
            className="chapter-watermark pointer-events-none block select-none font-display text-[clamp(3.25rem,6vw,5.25rem)] font-bold leading-none tracking-tighter text-ink/[0.12] stage-morph"
          >
            {chapterNumber}
          </span>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: project.theme.pageAccent }}
                aria-hidden="true"
              />
              <span className="rounded-full bg-surface stage-morph border border-border px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary">
                {CATEGORY_LABEL[project.category]}
              </span>
              <span className="text-xs font-medium tabular-nums text-ink-muted stage-morph">
                {project.year}
              </span>
              {project.eventLabel && (
                <span className="text-xs font-semibold text-accent stage-morph">
                  · {project.eventLabel}
                </span>
              )}
            </div>

            <h3 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl group-hover:text-accent stage-morph">
              {project.title}
            </h3>

            <div className="min-h-[3.2rem] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeLens}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="text-base leading-relaxed text-ink-secondary stage-morph"
                >
                  {project.lensLine[activeLens]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface/85 px-2.5 py-1 text-xs font-medium text-ink-secondary stage-morph"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-accent transition-transform duration-300 group-hover:translate-x-1.5 stage-morph">
              View case study
              <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
