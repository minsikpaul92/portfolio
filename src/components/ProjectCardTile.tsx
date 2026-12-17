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
  size = "default",
  priority = false,
  className = "",
  onCardHoverStart,
  onCardHoverEnd,
}: {
  project: ProjectItem;
  activeLens: CapabilityLens;
  size?: "large" | "default";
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
    <div className={className}>
      <Link
        href={href}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        className="group block origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] hover:-translate-y-1.5 focus-visible:scale-[1.02] motion-reduce:transform-none focus:outline-none"
      >
        {/* Dennis-style tinted studio mat framing the 16:10 artwork */}
        <div
          className="relative overflow-hidden rounded-2xl border border-border/75 p-3.5 sm:p-5 transition-shadow duration-300 group-hover:shadow-xl"
          style={{
            background: `color-mix(in srgb, ${project.brandHexLight} 11%, var(--surface))`,
          }}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-bg shadow-[0_10px_26px_rgba(0,0,0,0.09)]">
            <Image
              src={project.coverImage}
              alt={`${project.title}: ${project.subtitle}`}
              fill
              priority={priority}
              sizes={
                size === "large"
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 50vw"
              }
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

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

            {/* Subtle view pill on mobile/tablet and keyboard focus (desktop pointer uses floating GSAP orb) */}
            <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-bg/92 px-3 py-1 text-xs font-semibold text-ink opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:hidden lg:group-focus-visible:opacity-100">
              Open
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </span>

            {/* Bottom brand accent sweep bar */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              style={{ backgroundColor: project.brandHexLight }}
            />
          </div>
        </div>

        {/* Crisp title + category badge + animated capability-aware 1-line caption */}
        <div className="mt-4 space-y-2 border-b border-border/65 pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: project.brandHexLight }}
                aria-hidden="true"
              />
              <h3 className="truncate font-display text-xl sm:text-2xl font-bold tracking-tight text-ink group-hover:text-accent accent-transition">
                {project.title}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary">
                {CATEGORY_LABEL[project.category]}
              </span>
              <span className="text-xs font-medium tabular-nums text-ink-muted">
                {project.year}
              </span>
            </div>
          </div>

          {project.eventLabel && (
            <p className="truncate text-xs font-semibold text-accent accent-transition">
              {project.eventLabel}
            </p>
          )}

          <div className="min-h-[2.6rem] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeLens}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="line-clamp-2 text-sm leading-relaxed text-ink-secondary"
              >
                {project.lensLine[activeLens]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </Link>
    </div>
  );
}
