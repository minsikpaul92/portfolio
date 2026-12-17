"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, Send, ShieldAlert, ShieldCheck } from "lucide-react";

type TreatId = "chicken" | "bone" | "peanut";

interface TreatCase {
  id: TreatId;
  label: string;
  verdict: "SAFE" | "WARNING" | "DANGER";
  ruleNote: string;
  aiReason: string;
  draft: string;
}

const TREATS: TreatCase[] = [
  {
    id: "chicken",
    label: "Freeze-Dried Chicken",
    verdict: "SAFE",
    ruleNote: "Rule table: 0 matched allergens (Pet profile: Chicken-safe, no grain)",
    aiReason: "Nemotron 3 Ultra: Single-ingredient poultry matches Mumu's dietary profile.",
    draft: "Gave Mumu 2 freeze-dried chicken bites after her afternoon park walk. Zero reactions!",
  },
  {
    id: "bone",
    label: "Smoked Marrow Bone",
    verdict: "WARNING",
    ruleNote: "Rule table: Caution flag (hard bone / fat content sensitivity)",
    aiReason: "Nemotron 3 Ultra + Tavily: FDA warns cooked bones can splinter. Needs owner OK.",
    draft: "Hi! Before offering a smoked marrow treat, wanted to confirm if Mumu handles chews okay?",
  },
  {
    id: "peanut",
    label: "Sugar-Free PB",
    verdict: "DANGER",
    ruleNote: "Rule table: HARD BLOCK (Xylitol / birch sugar toxic to dogs)",
    aiReason: "Nemotron 3 Ultra: Xylitol causes rapid canine hypoglycemia. Verdict cannot be softened.",
    draft: "Blocked from offering treat: label lists Xylitol (toxic to dogs). Logged safely instead.",
  },
];

export function GolditoPreview() {
  const [mode, setMode] = useState<"interactive" | "screenshot">("interactive");
  const [selected, setSelected] = useState<TreatId>("peanut");
  const [approved, setApproved] = useState(false);

  const current = TREATS.find((t) => t.id === selected) ?? TREATS[0];

  const verdictBadge =
    current.verdict === "SAFE"
      ? {
          bg: "var(--status-ok-bg)",
          color: "var(--status-ok)",
          Icon: ShieldCheck,
        }
      : current.verdict === "WARNING"
        ? {
            bg: "var(--status-warn-bg)",
            color: "var(--status-warn)",
            Icon: AlertTriangle,
          }
        : {
            bg: "var(--status-danger-bg)",
            color: "var(--status-danger)",
            Icon: ShieldAlert,
          };

  const VerdictIcon = verdictBadge.Icon;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle/70">
      {/* Header switcher */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-3 py-2">
        <span className="font-mono text-[11px] font-medium text-ink-secondary">
          Goldito · Nemotron 3 Guard
        </span>
        <div
          role="tablist"
          aria-label="Goldito preview mode"
          className="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "interactive"}
            onClick={() => setMode("interactive")}
            className={`rounded px-2 py-0.5 font-medium transition-colors ${
              mode === "interactive"
                ? "bg-surface text-ink shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Interactive
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "screenshot"}
            onClick={() => setMode("screenshot")}
            className={`rounded px-2 py-0.5 font-medium transition-colors ${
              mode === "screenshot"
                ? "bg-surface text-ink shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Screenshot
          </button>
        </div>
      </div>

      {mode === "screenshot" ? (
        <div className="relative h-56 w-full bg-surface">
          <Image
            src="/media/goldito/03-treat-check.png"
            alt="Goldito Treat Safety Check screenshot"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex h-56 flex-col justify-between gap-2.5 p-3.5">
          {/* Treat selector pills */}
          <div className="flex flex-wrap gap-1.5">
            {TREATS.map((treat) => {
              const active = treat.id === selected;
              return (
                <button
                  key={treat.id}
                  type="button"
                  onClick={() => {
                    setSelected(treat.id);
                    setApproved(false);
                  }}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-accent-border bg-accent-soft text-accent"
                      : "border-border bg-surface text-ink-secondary hover:text-ink"
                  }`}
                >
                  {treat.label}
                </button>
              );
            })}
          </div>

          {/* Verdict panel */}
          <div className="rounded-lg border border-border bg-surface p-2.5 text-xs space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold"
                style={{ backgroundColor: verdictBadge.bg, color: verdictBadge.color }}
              >
                <VerdictIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {current.verdict}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                Rule Floor Locked
              </span>
            </div>
            <p className="font-medium text-ink leading-snug">{current.ruleNote}</p>
            <p className="text-[11px] text-ink-secondary leading-snug">{current.aiReason}</p>
          </div>

          {/* Human approval gate */}
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-2.5 py-2">
            <p className="truncate text-[11px] text-ink-secondary">
              <span className="font-semibold text-ink">Draft:</span> {current.draft}
            </p>
            <button
              type="button"
              onClick={() => setApproved((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-on hover:bg-accent-strong accent-transition"
            >
              {approved ? (
                <>
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Sent
                </>
              ) : (
                <>
                  <Send className="h-3 w-3" aria-hidden="true" />
                  Approve
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
