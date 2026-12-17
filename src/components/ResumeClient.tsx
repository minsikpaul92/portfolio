"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Download, Printer } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";

export function ResumeClient() {
  const [copied, setCopied] = useState(false);

  const handleDownloadOrPrint = async () => {
    try {
      const res = await fetch("/resume.pdf", { method: "HEAD" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = "/resume.pdf";
        a.download = "Minsik_Kim_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    } catch {
      // Fallback to print-to-PDF cleanly
    }
    window.print();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-border-strong"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied email" : PROFILE.email}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-border-strong"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={handleDownloadOrPrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-on hover:bg-accent-strong"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <article className="rounded-2xl border border-border bg-surface p-6 sm:p-10 space-y-6 card-surface">
          <header className="border-b border-border pb-4 space-y-1.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {PROFILE.name}
            </h1>
            <p className="text-sm font-semibold text-accent">{PROFILE.roleTitle}</p>
            <p className="text-xs text-ink-secondary">
              {PROFILE.location} | {PROFILE.email} | github.com/minsikpaul92 | linkedin.com/in/minsikpaul92
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
              Technical Skills
            </h2>
            <div className="space-y-1 text-xs leading-relaxed text-ink-secondary">
              {PROFILE.skills.map((group) => (
                <p key={group.group}>
                  <strong className="text-ink">{group.group}:</strong> {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
              Experience
            </h2>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">
                  LeadManager CA | Agentic AI Software Developer (Co-op)
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  May 4 - Aug 7, 2026 | Remote, Canada
                </span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed text-ink-secondary">
                <li>
                  Merged ~130 pull requests across 3 repositories (B2B Flutter/Firebase CRM, Primed FastAPI backend, React Native/Expo client) and authored ~120 GitHub Projects issues and Miro C4 diagrams.
                </li>
                <li>
                  Built the Primed FastAPI + PostgreSQL (pgvector) RAG backend from an empty repo, cutting hallucinations from ~30% to &lt;5% in internal testing; added Redis caching, rate limiting, and idempotent billing webhooks.
                </li>
                <li>
                  Hardened the B2B CRM: owned Bill of Sale PDF generation end to end (9 PRs in one week), migrated image processing to webhooks + watchdog, and resolved 10 security findings (0 Critical open).
                </li>
                <li>
                  Built the GitHub Actions CI pipeline running a 702-test suite (grown from 0 with AI-assisted development) against real PostgreSQL and Redis, plus digest-pinned Cloud Run deploys.
                </li>
              </ul>
            </div>

            <div className="space-y-1 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">
                  {PROFILE.experienceExtra.company} | {PROFILE.experienceExtra.role}
                </h3>
                <span className="font-mono text-xs text-ink-muted">Nov 2025 - Feb 2026</span>
              </div>
              <p className="text-xs text-ink-secondary">{PROFILE.experienceExtra.oneLiner}</p>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
              Selected Projects
            </h2>
            <ul className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <li>
                <strong className="text-ink">Goldito (Sep - Oct 2026):</strong> Full-Stack Lead & AI Backend on a 4-person team (207/305 PRs). Built FastAPI + NVIDIA Nemotron 3 (on Nebius Token Factory) + Supabase RLS pet-care platform with approval-gated drafts and deterministic allergen rule tables.
              </li>
              <li>
                <strong className="text-ink">PairPocket (Jul 2026 - Present):</strong> Solo-built dual-currency (KRW/CAD) household ledger PWA in Next.js 16 (Cloudflare Workers), FastAPI (Heroku), and MongoDB (212 PRs, ~5 months daily use); benchmarked 4 vision models x 5 receipts x 100 runs to deploy two-pass GLM-5.3-Flash scanning.
              </li>
              <li>
                <strong className="text-ink">RollTO (Nov - Dec 2026):</strong> Frontend Developer (3-person team, City of Toronto 2026 Open Data Awards entry). Built Next.js/TypeScript UI from Figma, wired slope/stair filters to the team&apos;s A* router, matched Toronto Road Restrictions, and implemented live turn-by-turn navigation.
              </li>
              <li>
                <strong className="text-ink">Starlight (Dec 2026 - Present):</strong> Solo React + Three.js + Firebase + Cloudflare Workers event check-in and stage show app; scheduled for a 60-guest year-end event on Dec 18, 2026, with Firestore rules tested in CI via Firebase emulator.
              </li>
              <li>
                <strong className="text-ink">JD Validity Classifier (Nov 2025, 1st Place SEC Hackathon):</strong> Team lead; built Python/scikit-learn Logistic Regression + Random Forest (~78% test accuracy) job-posting compliance checker served on FastAPI.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
              Education & Leadership
            </h2>
            <div className="text-xs leading-relaxed text-ink-secondary space-y-1">
              <p>
                <strong className="text-ink">
                  Seneca Polytechnic | Advanced Diploma, Computer Programming and Analysis
                </strong>{" "}
                (Sep 2024 - Expected Aug 2027) | Key Coursework: {PROFILE.education.coursework.join(", ")}.
              </p>
              <p>
                <strong className="text-ink">Leadership:</strong> President of codeXperts (scaled 70 to 200+ members); KCWA Digital Bridge Project Assistant Volunteer (Oct - Dec 2025); HubSpot Sales Hub Certified.
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
