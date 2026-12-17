"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useAccent } from "@/components/AccentProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiquidButton } from "@/components/MagneticButton";
import { SpinningGlobe } from "@/components/SpinningGlobe";
import { ProjectCardTile } from "@/components/ProjectCardTile";
import {
  CAPABILITY_LENSES,
  CapabilityLens,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from "@/data/lenses";
import { ALL_PROJECTS, ALL_PROJECTS_MAP } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { applyStageTheme } from "@/lib/stageTheme";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PROOF_ITEMS = [
  {
    title: "0 -> 1 Co-op Launch",
    detail: "Built a live AI car-buying app from scratch in 4 months",
  },
  {
    title: "1st Place Winner",
    detail: "Seneca SEC 2025 & 2026 Hackathon Finalist",
  },
  {
    title: "200+ Builders",
    detail: "President of codeXperts coding club in Toronto",
  },
] as const;

const CORE_STACK = [
  "Python FastAPI",
  "TypeScript",
  "Next.js",
  "React Native",
  "Flutter",
  "SwiftUI",
  "PostgreSQL / pgvector",
  "MongoDB",
  "Redis",
  "Google Cloud Run",
] as const;

export function PortfolioHome() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [activeLens, setActiveLens] = useState<CapabilityLens>("all");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [washColor, setWashColor] = useState<string>("#F8F0DC");
  const [activeChapterSlug, setActiveChapterSlug] = useState<string | null>(null);
  const { clearPreview } = useAccent();

  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroPortraitRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const firstTextRef = useRef<HTMLSpanElement | null>(null);
  const secondTextRef = useRef<HTMLSpanElement | null>(null);
  const statementRef = useRef<HTMLElement | null>(null);
  const gridContainerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const cursorOrbRef = useRef<HTMLDivElement | null>(null);

  const xCursorRef = useRef<((v: number) => void) | null>(null);
  const yCursorRef = useRef<((v: number) => void) | null>(null);
  const hasFilterMountedRef = useRef(false);

  const headlineWords = useMemo(() => PROFILE.headline.split(" "), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: ALL_PROJECTS.length,
      work: 0,
      hackathon: 0,
      project: 0,
    };
    for (const item of ALL_PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const categoryFiltered = useMemo(
    () =>
      activeCategory === "all"
        ? ALL_PROJECTS
        : ALL_PROJECTS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const capabilityCounts = useMemo(() => {
    const counts: Record<CapabilityLens, number> = {
      all: categoryFiltered.length,
      ai: 0,
      civic: 0,
      collab: 0,
      systems: 0,
      interactive: 0,
    };
    for (const item of categoryFiltered) {
      for (const cap of item.capabilities) {
        counts[cap] += 1;
      }
    }
    return counts;
  }, [categoryFiltered]);

  const filteredProjects = useMemo(() => {
    if (activeLens === "all") return categoryFiltered;
    return categoryFiltered
      .filter((item) => item.capabilities.includes(activeLens))
      .sort((a, b) => a.lensOrder[activeLens] - b.lensOrder[activeLens]);
  }, [categoryFiltered, activeLens]);

  // Continuous GPU multi-stop perceptual oklab gradient spanning all visible chapters
  const workGradientBg = useMemo(() => {
    if (filteredProjects.length === 0) return "var(--neutral-bg)";
    const total = filteredProjects.length;
    const pad = Math.min(3.2, (100 / total) * 0.22);
    const stops: string[] = ["var(--neutral-bg) 0%"];

    filteredProjects.forEach((proj, idx) => {
      const center = ((idx + 0.5) / total) * 100;
      const start = Math.max(0.5, center - pad).toFixed(2);
      const end = Math.min(99.5, center + pad).toFixed(2);
      stops.push(`${proj.theme.pageBg} ${start}%`, `${proj.theme.pageBg} ${end}%`);
    });

    stops.push("var(--neutral-surface) 100%");
    return `linear-gradient(180deg in oklab, ${stops.join(", ")})`;
  }, [filteredProjects]);

  const chromeSlug = useMemo(() => {
    if (hoveredSlug && filteredProjects.some((p) => p.slug === hoveredSlug)) {
      return hoveredSlug;
    }
    if (activeChapterSlug && filteredProjects.some((p) => p.slug === activeChapterSlug)) {
      return activeChapterSlug;
    }
    return null;
  }, [hoveredSlug, activeChapterSlug, filteredProjects]);

  const activePillData = useMemo(() => {
    if (!chromeSlug) return null;
    const idx = filteredProjects.findIndex((p) => p.slug === chromeSlug);
    if (idx === -1) return null;
    return {
      indexLabel: String(idx + 1).padStart(2, "0"),
      totalLabel: String(filteredProjects.length).padStart(2, "0"),
      project: filteredProjects[idx],
    };
  }, [chromeSlug, filteredProjects]);

  // Sync frosted Navbar & sticky filter chrome with active/hovered project mood
  useEffect(() => {
    if (!chromeSlug) {
      applyStageTheme(null);
      return;
    }
    const target = ALL_PROJECTS_MAP[chromeSlug];
    applyStageTheme(target ? target.theme : null, null);
  }, [chromeSlug]);

  useEffect(() => {
    return () => applyStageTheme(null);
  }, []);

  // GSAP Hero Parallax, Velocity-Reactive Marquee & Statement Word Lighting
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions ?? {};

          if (heroPortraitRef.current && !reduceMotion) {
            gsap.to(heroPortraitRef.current, {
              yPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: "#hero-stage",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          if (statementRef.current && !reduceMotion) {
            gsap.fromTo(
              ".statement-word",
              { opacity: 0.24 },
              {
                opacity: 1,
                stagger: 0.08,
                ease: "none",
                scrollTrigger: {
                  trigger: statementRef.current,
                  start: "top 82%",
                  end: "bottom 52%",
                  scrub: 0.5,
                },
              }
            );
          }

          if (
            marqueeTrackRef.current &&
            firstTextRef.current &&
            secondTextRef.current &&
            !reduceMotion
          ) {
            let xPercent = 0;
            let direction = -1;

            gsap.to(marqueeTrackRef.current, {
              x: () => (isDesktop ? -180 : -80),
              ease: "none",
              scrollTrigger: {
                trigger: "#hero-stage",
                start: "top top",
                end: "bottom top",
                scrub: 0.35,
                onUpdate: (self) => {
                  direction = self.direction === 1 ? -1 : 1;
                },
              },
            });

            const tick = () => {
              if (!firstTextRef.current || !secondTextRef.current) return;
              if (xPercent <= -100) xPercent = 0;
              if (xPercent > 0) xPercent = -100;
              gsap.set(firstTextRef.current, { xPercent });
              gsap.set(secondTextRef.current, { xPercent });
              xPercent += 0.055 * direction;
            };

            gsap.ticker.add(tick);
            return () => {
              gsap.ticker.remove(tick);
            };
          }
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  // GSAP Chapter Probe for Frosted Chrome + Sticky Progress + Image/Watermark Parallax
  useGSAP(
    () => {
      const container = gridContainerRef.current;
      if (!container) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const chapters = gsap.utils.toArray<HTMLElement>("[data-project-chapter]", container);

      if (chapters.length === 0) {
        return;
      }

      const syncNearestChapter = () => {
        const probeY = window.innerHeight * 0.52;
        const firstRect = chapters[0].getBoundingClientRect();
        const lastRect = chapters[chapters.length - 1].getBoundingClientRect();

        if (firstRect.top >= window.innerHeight * 0.72 || lastRect.bottom <= window.innerHeight * 0.25) {
          setActiveChapterSlug(null);
          return;
        }

        let closestSlug: string | null = null;
        let closestDist = Number.POSITIVE_INFINITY;
        for (const ch of chapters) {
          const r = ch.getBoundingClientRect();
          const center = (r.top + r.bottom) * 0.5;
          const dist = Math.abs(center - probeY);
          if (dist < closestDist) {
            closestDist = dist;
            closestSlug = ch.dataset.slug ?? null;
          }
        }
        setActiveChapterSlug(closestSlug);
      };

      ScrollTrigger.create({
        trigger: container,
        start: "top 72%",
        end: "bottom 25%",
        onEnter: syncNearestChapter,
        onEnterBack: syncNearestChapter,
        onUpdate: syncNearestChapter,
        onRefresh: (self) => {
          if (self.isActive) {
            syncNearestChapter();
          } else {
            setActiveChapterSlug(null);
          }
        },
        onLeaveBack: () => setActiveChapterSlug(null),
        onLeave: () => setActiveChapterSlug(null),
      });

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 55%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      if (!reduceMotion) {
        for (const chapter of chapters) {
          const media = chapter.querySelector<HTMLElement>(".chapter-parallax-media");
          const watermark = chapter.querySelector<HTMLElement>(".chapter-watermark");

          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (watermark) {
            gsap.fromTo(
              watermark,
              { yPercent: 18 },
              {
                yPercent: -18,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }
      }

      ScrollTrigger.refresh();
    },
    { scope: gridContainerRef, dependencies: [activeCategory, activeLens, filteredProjects.length] }
  );

  // GSAP Floating "View" Cursor Orb on Desktop Chapters
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions ?? {};
          const orb = cursorOrbRef.current;
          if (!orb || !isDesktop || reduceMotion) return;

          gsap.set(orb, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
          xCursorRef.current = gsap.quickTo(orb, "left", { duration: 0.28, ease: "power3.out" });
          yCursorRef.current = gsap.quickTo(orb, "top", { duration: 0.28, ease: "power3.out" });

          return () => {
            xCursorRef.current = null;
            yCursorRef.current = null;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  useGSAP(
    () => {
      const orb = cursorOrbRef.current;
      if (!orb) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions ?? {};
          if (!isDesktop || reduceMotion) return;

          if (hoveredSlug !== null) {
            gsap.to(orb, {
              scale: 1,
              autoAlpha: 1,
              duration: 0.24,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(orb, {
              scale: 0,
              autoAlpha: 0,
              duration: 0.2,
              ease: "power2.in",
              overwrite: "auto",
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [hoveredSlug] }
  );

  // GSAP Stagger Reveal When Switching Filters
  useGSAP(
    () => {
      if (!hasFilterMountedRef.current) {
        hasFilterMountedRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".project-card-item",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      });

      return () => mm.revert();
    },
    { scope: gridContainerRef, dependencies: [activeCategory, activeLens] }
  );

  const handleGridMouseMove = (e: React.MouseEvent) => {
    xCursorRef.current?.(e.clientX);
    yCursorRef.current?.(e.clientY);
  };

  const handleCategoryChange = (cat: ProjectCategory) => {
    setHoveredSlug(null);
    clearPreview();
    setActiveCategory(cat);

    if (activeLens !== "all") {
      const nextItems =
        cat === "all"
          ? ALL_PROJECTS
          : ALL_PROJECTS.filter((item) => item.category === cat);
      const stillHasMatches = nextItems.some((item) =>
        item.capabilities.includes(activeLens)
      );
      if (!stillHasMatches) {
        setActiveLens("all");
      }
    }
  };

  const handleLensChange = (lens: CapabilityLens) => {
    setHoveredSlug(null);
    clearPreview();
    setActiveLens(lens);
  };

  const resetAllFilters = () => {
    setHoveredSlug(null);
    clearPreview();
    setActiveCategory("all");
    setActiveLens("all");
  };

  return (
    <div ref={pageRef} className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* DENNIS SNELLENBERG SCULPTURAL HERO */}
        <section
          id="hero-stage"
          className="relative z-20 flex min-h-[90svh] w-full flex-col justify-between overflow-hidden text-white"
          style={{ backgroundColor: "var(--hero-bg)" }}
        >
          <div
            ref={heroPortraitRef}
            className="pointer-events-none absolute inset-0 flex items-end justify-center"
          >
            <div className="relative h-[86%] w-full max-w-[660px]">
              <Image
                src="/media/profile/hero-portrait.jpg"
                alt="Minsik Kim studio portrait"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 660px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, var(--hero-bg) 0%, transparent 18%, transparent 72%, var(--hero-bg) 100%), linear-gradient(to right, var(--hero-bg) 0%, transparent 18%, transparent 82%, var(--hero-bg) 100%)",
                }}
              />
            </div>
          </div>

          <div className="h-20" />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-0">
            <div
              className="inline-flex items-center gap-4 self-start rounded-full sm:rounded-l-none sm:rounded-r-full py-3 pr-5 pl-5 sm:pl-8 text-sm font-medium text-white"
              style={{ backgroundColor: "var(--hero-pill)" }}
            >
              <span className="leading-tight">
                Located in
                <br />
                Toronto, Canada
              </span>
              <SpinningGlobe />
            </div>

            <div className="space-y-3 sm:pr-10">
              <ArrowDownRight className="h-6 w-6 text-white/90" aria-hidden="true" />
              <h1 className="font-display text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">
                AI & Full-Stack
                <br />
                Software Engineer
              </h1>
            </div>
          </div>

          <div className="relative z-10 w-full overflow-hidden pb-4 pt-6 select-none">
            <div className="mx-auto mb-2 hidden max-w-7xl justify-end px-8 sm:flex">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/80 hover:text-white transition-colors"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              </a>
            </div>

            <div
              ref={marqueeTrackRef}
              className="relative flex whitespace-nowrap font-display text-[clamp(4.2rem,13vw,11.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-white"
            >
              <span ref={firstTextRef} className="inline-block pr-8">
                Minsik Kim · Minsik Kim ·
              </span>
              <span
                ref={secondTextRef}
                aria-hidden="true"
                className="inline-block pr-8"
              >
                Minsik Kim · Minsik Kim ·
              </span>
            </div>
          </div>
        </section>

        {/* STATEMENT + LIQUID FILL ABOUT ORB + PROOF RIBBON (anchored neutral-bg top edge) */}
        <section
          ref={statementRef}
          className="neutral-stage-scope gallery-dot-grid relative z-20 w-full bg-[var(--neutral-bg)] text-ink"
        >
          <div className="mx-auto max-w-6xl px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-4xl lg:col-span-7">
                {headlineWords.map((word, idx) => (
                  <React.Fragment key={idx}>
                    <span className="statement-word inline-block">{word}</span>
                    {idx < headlineWords.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </p>

              <div className="flex flex-col items-start gap-8 lg:col-span-5 lg:pl-8">
                <p className="text-base leading-relaxed text-ink-secondary">
                  {PROFILE.summary}
                </p>

                <LiquidButton
                  href="#about"
                  transitionLabel="About"
                  strength={0.4}
                  textStrength={0.2}
                  className="h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-ink text-sm font-semibold text-bg transition-colors"
                  textClassName="group-hover:text-white"
                >
                  About me
                </LiquidButton>
              </div>
            </div>

            {/* Editorial Proof Ribbon */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-y border-border/80 py-6 sm:grid-cols-3 sm:gap-8">
              {PROOF_ITEMS.map((item) => (
                <div key={item.title} className="space-y-1">
                  <p className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                    {item.title}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORK: NATIVE PERCEPTUAL OKLAB VERTICAL GRADIENT + PURE HOVER WASH */}
        <section
          id="work"
          className="relative z-10 w-full scroll-mt-20"
          style={{ backgroundImage: workGradientBg }}
        >
          {/* Architectural micro-dot layer spanning the continuous gradient */}
          <div
            aria-hidden="true"
            className="gallery-dot-grid pointer-events-none absolute inset-0 z-0 opacity-60"
          />

          {/* Silky 500ms pure-color hover wash inside #work stacking context */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              backgroundColor: washColor,
              opacity: hoveredSlug ? 1 : 0,
            }}
          />

          <div className="relative z-10 mx-auto max-w-6xl px-5 pt-4 pb-20 sm:px-8 sm:pb-28">
            <div className="sticky top-[68px] z-30 -mx-5 mb-4 border-b border-border/55 bg-bg/82 px-5 py-2.5 backdrop-blur-xl stage-morph sm:-mx-8 sm:px-8 sm:py-4">
              <div className="flex flex-col gap-2.5 sm:gap-3.5">
                <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-3xl stage-morph">
                      Selected Work
                    </h2>

                    {activePillData ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink tabular-nums md:hidden stage-morph">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activePillData.project.theme.pageAccent }}
                          aria-hidden="true"
                        />
                        {activePillData.indexLabel} · {activePillData.project.title}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-ink-muted tabular-nums md:hidden">
                        {filteredProjects.length} / {ALL_PROJECTS.length}
                      </span>
                    )}
                  </div>

                  {/* Category Filter: All / Work / Hackathons / Projects */}
                  <div
                    role="tablist"
                    aria-label="Filter by work type"
                    className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto sm:flex-wrap"
                  >
                    {PROJECT_CATEGORIES.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold stage-morph cursor-pointer ${
                            active
                              ? "bg-ink text-bg"
                              : "bg-surface text-ink-secondary hover:text-ink"
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span
                            className={`text-xs tabular-nums ${
                              active ? "opacity-75" : "text-ink-muted"
                            }`}
                          >
                            {categoryCounts[cat.id]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Capability Focus Filter + Live Chapter Indicator Pill */}
                <div className="flex items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Filter by capability focus"
                    className="no-scrollbar flex flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full bg-surface p-1 stage-morph sm:flex-wrap sm:gap-1 sm:p-1.5"
                  >
                    {CAPABILITY_LENSES.map((lens) => {
                      const active = activeLens === lens.id;
                      const count = capabilityCounts[lens.id];
                      const disabled = count === 0;

                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          disabled={disabled}
                          onClick={() => handleLensChange(lens.id)}
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm font-semibold stage-morph ${
                            disabled
                              ? "cursor-not-allowed opacity-40 text-ink-muted"
                              : active
                                ? "bg-accent text-accent-on cursor-pointer"
                                : "text-ink-secondary hover:text-ink cursor-pointer"
                          }`}
                        >
                          <span>{lens.label}</span>
                          <span
                            className={`text-xs tabular-nums ${
                              active ? "opacity-80" : "text-ink-muted"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {activePillData ? (
                    <p className="hidden md:inline-flex shrink-0 items-center gap-2 rounded-full bg-surface px-3.5 py-1 text-xs font-semibold text-ink tabular-nums stage-morph">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: activePillData.project.theme.pageAccent }}
                        aria-hidden="true"
                      />
                      <span>
                        {activePillData.indexLabel} / {activePillData.totalLabel} ·{" "}
                        {activePillData.project.title}
                      </span>
                    </p>
                  ) : (
                    <p className="hidden md:block shrink-0 text-xs font-medium text-ink-muted tabular-nums">
                      Showing {filteredProjects.length} of {ALL_PROJECTS.length}
                    </p>
                  )}
                </div>
              </div>

              {/* Scroll-driven chapter progress bar along bottom edge of sticky bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left scale-x-0 bg-accent stage-morph"
                />
              </div>
            </div>

            {/* UNINTERRUPTED ZIG-ZAG CHAPTERS OVER CONTINUOUS OKLAB GRADIENT */}
            <div
              id="work-chapters"
              ref={gridContainerRef}
              onMouseMove={handleGridMouseMove}
              onMouseLeave={() => {
                setHoveredSlug(null);
                clearPreview();
              }}
              className="relative"
            >
              {filteredProjects.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface/70 px-6 py-16 text-center">
                  <p className="text-sm text-ink-secondary">
                    No projects match that exact combination.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-bg hover:bg-accent hover:text-accent-on transition-colors cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  {filteredProjects.map((project, idx) => (
                    <ProjectCardTile
                      key={project.slug}
                      project={project}
                      activeLens={activeLens}
                      index={idx}
                      isActive={activePillData?.project.slug === project.slug}
                      dimmed={Boolean(hoveredSlug && hoveredSlug !== project.slug)}
                      priority={idx < 2}
                      className="project-card-item"
                      onCardHoverStart={(item) => {
                        setWashColor(item.theme.pageBg);
                        setHoveredSlug(item.slug);
                      }}
                      onCardHoverEnd={() => {
                        setHoveredSlug(null);
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Floating GSAP "View" Circular Cursor Orb (Desktop) */}
              <div
                ref={cursorOrbRef}
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex h-20 w-20 items-center justify-center gap-1 rounded-full bg-accent text-xs font-semibold text-accent-on shadow-xl stage-morph"
              >
                <span>View</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* WARM STONE ABOUT & COURSEWORK CHAPTER BAND (anchored neutral-surface bottom edge) */}
        <section
          id="about"
          className="neutral-stage-scope relative z-20 w-full scroll-mt-20 border-t border-border/80 bg-[var(--neutral-surface)] py-20 text-ink"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <div className="space-y-3 border-t border-border-strong pt-5">
                <h2 className="font-display text-lg font-bold text-ink">Experience</h2>
                <div className="space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                  <p>
                    <Link
                      href="/work/leadmanager"
                      className="font-semibold text-ink underline decoration-border-strong underline-offset-4 hover:text-accent"
                    >
                      LeadManager CA
                    </Link>{" "}
                    (May - Aug 2026 Co-op). Built a new AI car-buying assistant from an empty repo to live cloud launch, pairing fact-checked chatbot recommendations with a hardened dealer app.
                  </p>
                  <p>
                    Trillium Innotech (Nov 2025 - Feb 2026): Prototyped a hybrid image-and-data product recommendation system at proof-of-concept stage.
                  </p>
                  <p>
                    Seongbo Tech Inc. (2022 - 2023): Technical Sales Assistant Manager focused on B2B operations and import GTM.
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border-strong pt-5">
                <h2 className="font-display text-lg font-bold text-ink">
                  Education & Key Coursework
                </h2>
                <div className="space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                  <p>
                    <strong className="text-ink">Seneca Polytechnic</strong> · Computer Programming & Analysis (Sep 2024 - Expected Aug 2027)
                  </p>
                  <p>
                    Key Courses: {PROFILE.education.coursework.join(", ")}.
                  </p>
                  <p>
                    B.Eng. Biotechnology, Gachon University · 1st Place, Seneca SEC 2025 Hackathon.
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border-strong pt-5">
                <h2 className="font-display text-lg font-bold text-ink">
                  Leadership & Community
                </h2>
                <div className="space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                  <p>
                    President of codeXperts (200+ members), running workshops and Seneca&apos;s coding competition.
                  </p>
                  <p>
                    KCWA Digital Bridge Volunteer (helped Korean-Canadian seniors safely use banking and government portals) and HubSpot Sales Hub Certified.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Core Stack Pill Strip */}
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Core Stack
              </span>
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer topBgClass="bg-[var(--neutral-surface)]" className="relative z-20 mt-0" />
    </div>
  );
}
