import type { Metadata } from "next";
import { CaseStudyView } from "@/components/CaseStudyView";
import { ALL_PROJECTS_MAP } from "@/data/projects";

export const metadata: Metadata = {
  title: "LeadManager CA Co-op Case Study | Minsik Kim",
  description:
    "14-week Agentic AI Software Developer co-op: B2B CRM security & webhooks plus Primed FastAPI/pgvector backend built from an empty repo.",
};

export default function LeadManagerWorkPage() {
  const project = ALL_PROJECTS_MAP["leadmanager"];

  const timelineBreakdown = (
    <section className="space-y-4">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
        14-Week Delivery Timeline
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-surface p-5 space-y-2">
          <div className="text-xs font-bold text-accent">
            Phase 1 | May 2026: Production B2B Dealer CRM (Flutter/Dart + Firebase)
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
            <li>
              - Fixed Safari/mobile Google Sign-In loops with production redirect routing.
            </li>
            <li>
              - Owned Bill of Sale PDF generation end to end (9 PRs in one week).
            </li>
            <li>
              - Migrated image processing from 30s polling to webhooks + watchdog + rate limiter.
            </li>
            <li>
              - Completed a 21-finding security audit (10 fixed, 0 Critical left open) and hotfixed a P0 signup outage.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-surface p-5 space-y-2">
          <div className="text-xs font-bold text-accent">
            Phase 2 & 3 | Jun - Aug 2026: Primed AI Assistant & Cross-Repo Ops
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
            <li>
              - Authored Miro C4 diagrams (1 context, 5 container, 20+ component) and ~120 issues; built FastAPI + PostgreSQL/pgvector backend from an empty repo.
            </li>
            <li>
              - Shipped streaming RAG over manufacturer catalogs + recalls, cutting hallucinations from ~30% to &lt;5% in internal testing.
            </li>
            <li>
              - Re-plumbed routing to proximity + round-robin within days after inventory scoring was dropped; shipped 3-repo balance alerts in one day.
            </li>
            <li>
              - Built GitHub Actions CI running a 702-test suite (AI-assisted from 0) against real Postgres and Redis with digest-pinned Cloud Run deploys.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );

  return (
    <CaseStudyView
      project={project}
      prevProject={{ title: "PairPocket", href: "/projects/pairpocket" }}
      nextProject={{ title: "RollTO", href: "/projects/rollto" }}
      extraSection={timelineBreakdown}
    />
  );
}
