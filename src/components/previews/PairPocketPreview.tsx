"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, Check, Sparkles } from "lucide-react";

export function PairPocketPreview() {
  const [mode, setMode] = useState<"interactive" | "screenshot">("interactive");
  const [ledger, setLedger] = useState<"shared" | "personal">("shared");
  const [receiptQuality, setReceiptQuality] = useState<"clean" | "smudged">("smudged");

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle/70">
      <div className="flex items-center justify-between border-b border-border bg-surface px-3 py-2">
        <span className="font-mono text-[11px] font-medium text-ink-secondary">
          PairPocket · 2-Pass Receipt Scan
        </span>
        <div
          role="tablist"
          aria-label="PairPocket preview mode"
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
            src="/media/pairpocket/ai-scan-poster.webp"
            alt="PairPocket AI receipt scan screen"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      ) : (
        <div className="flex h-56 flex-col justify-between gap-2.5 p-3.5">
          {/* Top controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setLedger("shared")}
                className={`rounded-md px-2 py-0.5 font-medium ${
                  ledger === "shared"
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Shared (KRW/CAD)
              </button>
              <button
                type="button"
                onClick={() => setLedger("personal")}
                className={`rounded-md px-2 py-0.5 font-medium ${
                  ledger === "personal"
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Personal Private
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setReceiptQuality((prev) => (prev === "smudged" ? "clean" : "smudged"))
              }
              className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] font-medium text-ink-secondary hover:text-ink"
            >
              <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
              Input: {receiptQuality === "smudged" ? "Smudged Tip" : "Crisp Receipt"}
            </button>
          </div>

          {/* Two-pass comparison */}
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-border bg-surface p-2">
              <div className="font-mono text-[10px] text-ink-muted">Pass 1 (Original)</div>
              <div className="mt-1 font-medium text-ink">
                {ledger === "shared" ? "No Frills Toronto" : "Kyobo Books Seoul"}
              </div>
              <div className="font-mono text-ink-secondary">
                Subtotal: {ledger === "shared" ? "CAD $42.80" : "KRW 38,000"}
              </div>
              <div className="font-mono text-ink-secondary">
                Tip: {receiptQuality === "smudged" ? "CAD $6.00?" : "CAD $6.40"}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface p-2">
              <div className="font-mono text-[10px] text-ink-muted">Pass 2 (Enhanced)</div>
              <div className="mt-1 font-medium text-ink">
                {ledger === "shared" ? "No Frills Toronto" : "Kyobo Books Seoul"}
              </div>
              <div className="font-mono text-ink-secondary">
                Subtotal: {ledger === "shared" ? "CAD $42.80" : "KRW 38,000"}
              </div>
              <div className="font-mono text-ink-secondary">
                Tip: {receiptQuality === "smudged" ? "CAD $8.00?" : "CAD $6.40"}
              </div>
            </div>
          </div>

          {/* Output decision */}
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-2.5 py-2 text-xs">
            <div className="flex items-center gap-1.5 min-w-0">
              {receiptQuality === "smudged" ? (
                <>
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--status-warn)" }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-[11px] text-ink">
                    Tip mismatch ($6 vs $8): <strong>left blank</strong> (never guessed)
                  </span>
                </>
              ) : (
                <>
                  <Check
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--status-ok)" }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-[11px] text-ink">
                    Both passes agree: auto-filled into <strong>{ledger}</strong> ledger
                  </span>
                </>
              )}
            </div>
            <span className="shrink-0 font-mono text-[10px] text-ink-muted">GLM-5.3</span>
          </div>
        </div>
      )}
    </div>
  );
}
