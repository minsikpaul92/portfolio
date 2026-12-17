import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { RouteAccentLock } from "@/components/AccentProvider";
import { RouteStageTheme } from "@/components/RouteStageTheme";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ProjectMiniPreview } from "@/components/previews/ProjectMiniPreview";
import type { ProjectItem } from "@/data/projects";

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
  extraSection,
}: {
  project: ProjectItem;
  prevProject?: { title: string; href: string };
  nextProject?: { title: string; href: string };
  extraSection?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink stage-morph">
      <RouteAccentLock accent={project.accentKey} />
      <RouteStageTheme theme={project.theme} />
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-12 sm:px-6 sm:pt-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-accent accent-transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: project.brandHexLight }}
              aria-hidden="true"
            />
            {project.brandName}
          </span>
        </div>

        {/* Brand-Tinted Visual Header */}
        <header className="rounded-2xl bg-accent-soft p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-accent">
            <span>{project.period}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.eventLabel ?? project.teamContext}</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-ink sm:text-lg">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-on hover:bg-accent-strong transition-colors"
              >
                Live App
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-bg px-4 py-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
              >
                GitHub
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.video && (
              <a
                href={project.links.video}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-bg px-4 py-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
              >
                Demo Video
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <span className="text-xs font-medium text-ink-secondary">
              {project.statusNote}
            </span>
          </div>
        </header>

        {/* Hero Visual Media */}
        <section className="overflow-hidden rounded-2xl bg-surface">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={project.coverImage}
              alt={`${project.title} showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-center"
            />
          </div>
        </section>

        {/* Interactive Demo Playground (Flagships) */}
        {project.hasInteractiveWidget && (
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-ink">
              Try Interactive Demo
            </h2>
            <ProjectMiniPreview slug={project.slug} />
          </section>
        )}

        {/* Problem & What I Built */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="rounded-2xl bg-surface p-6 space-y-2 md:col-span-5">
            <h2 className="font-display text-lg font-bold text-ink">Problem</h2>
            <p className="text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
            <div className="flex flex-wrap gap-1.5 pt-3">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-bg px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-surface p-6 space-y-3 md:col-span-7">
            <h2 className="font-display text-lg font-bold text-ink">What I Built</h2>
            <ul className="space-y-2.5">
              {project.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {extraSection}

        {project.architecture && (
          <section>
            <ArchitectureDiagram
              summary={project.architecture.summary}
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
            />
          </section>
        )}

        {project.decisions && project.decisions.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Key Decisions
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.decisions.map((decision) => (
                <article
                  key={decision.title}
                  className="rounded-2xl bg-surface p-5 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-ink">
                    {decision.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Context:</strong> {decision.context}
                  </p>
                  <p className="rounded-xl bg-accent-soft p-3 text-xs leading-relaxed text-ink">
                    <strong className="text-accent">Choice:</strong> {decision.choice}
                  </p>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Trade-off:</strong> {decision.tradeOff}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Multi-Screen Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Gallery
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {project.gallery.map((item) => (
                <figure key={item.src} className="space-y-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="text-xs text-ink-secondary">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Verification Notes */}
        <section className="rounded-2xl bg-accent-soft/75 p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-accent">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Scope & Verification
          </div>
          <ul className="space-y-1 text-xs leading-relaxed text-ink">
            {project.verification.map((note) => (
              <li key={note}>- {note}</li>
            ))}
          </ul>
        </section>

        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent case studies"
            className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            {prevProject ? (
              <Link
                href={prevProject.href}
                className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-accent hover:text-accent-on transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {prevProject.title}
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                href={nextProject.href}
                className="inline-flex items-center justify-end gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-accent hover:text-accent-on transition-colors"
              >
                {nextProject.title}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
      </main>

      <Footer topBgClass="bg-bg" />
    </div>
  );
}
