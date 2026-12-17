"use client";

import React, { useState } from "react";
import { AlertOctagon, Navigation } from "lucide-react";

export function RollTOPreview() {
  const [avoidStairs, setAvoidStairs] = useState(true);
  const [maxFivePct, setMaxFivePct] = useState(true);
  const [avoidRoadWork, setAvoidRoadWork] = useState(true);

  const routeMode =
    avoidStairs && maxFivePct && avoidRoadWork
      ? "accessible"
      : !avoidStairs
        ? "stairs"
        : !avoidRoadWork
          ? "construction"
          : "steep";

  const summary =
    routeMode === "accessible"
      ? { eta: "11 min", maxGrade: "3.2% max", note: "Curb-cut detour avoids stairs & road work" }
      : routeMode === "stairs"
        ? { eta: "7 min", maxGrade: "Stairs (Blocked)", note: "Shortest walk crosses 4 steps" }
        : routeMode === "construction"
          ? { eta: "9 min", maxGrade: "4.1% max", note: "Crosses active sidewalk closure" }
          : { eta: "8 min", maxGrade: "7.8% steep", note: "Uses steeper Spadina ramp segment" };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle/70">
      <div className="flex items-center justify-between border-b border-border bg-surface px-3 py-2">
        <span className="font-mono text-[11px] font-medium text-ink-secondary">
          RollTO · Slope-Aware Route UI
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-accent">
          <Navigation className="h-3 w-3" aria-hidden="true" />
          {summary.eta} | {summary.maxGrade}
        </span>
      </div>

      <div className="flex h-56 flex-col justify-between gap-2 p-3.5">
        {/* Route option toggles */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setAvoidStairs((v) => !v)}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              avoidStairs
                ? "border-accent-border bg-accent-soft text-accent"
                : "border-border bg-surface text-ink-secondary"
            }`}
          >
            Avoid stairs: {avoidStairs ? "On" : "Off"}
          </button>
          <button
            type="button"
            onClick={() => setMaxFivePct((v) => !v)}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              maxFivePct
                ? "border-accent-border bg-accent-soft text-accent"
                : "border-border bg-surface text-ink-secondary"
            }`}
          >
            Max grade: {maxFivePct ? "5%" : "8%"}
          </button>
          <button
            type="button"
            onClick={() => setAvoidRoadWork((v) => !v)}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              avoidRoadWork
                ? "border-accent-border bg-accent-soft text-accent"
                : "border-border bg-surface text-ink-secondary"
            }`}
          >
            Avoid road work: {avoidRoadWork ? "On" : "Off"}
          </button>
        </div>

        {/* SVG Street Graph with authentic RollTO slope colors & explicit labels */}
        <div className="relative flex-1 overflow-hidden rounded-lg border border-border bg-surface">
          <svg
            viewBox="0 0 360 118"
            className="h-full w-full"
            role="img"
            aria-label={`Toronto route map preview showing ${summary.note}`}
          >
            {/* Subtle Toronto grid */}
            <g stroke="currentColor" className="text-border" strokeWidth="1">
              <line x1="0" y1="30" x2="360" y2="30" />
              <line x1="0" y1="62" x2="360" y2="62" />
              <line x1="0" y1="94" x2="360" y2="94" />
              <line x1="70" y1="0" x2="70" y2="118" />
              <line x1="175" y1="0" x2="175" y2="118" />
              <line x1="285" y1="0" x2="285" y2="118" />
            </g>

            {/* Unselected alternate path */}
            <path
              d="M 38 94 L 175 94 L 175 30 L 322 30"
              fill="none"
              stroke="#DBD8FA"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Stairs barrier */}
            <g transform="translate(175, 62)">
              <rect
                x="-25"
                y="-10"
                width="50"
                height="20"
                rx="5"
                fill="#FAE4E2"
                stroke="#B63C32"
                strokeWidth="1.2"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#B63C32"
              >
                STAIRS
              </text>
            </g>

            {/* Road work barrier */}
            <g transform="translate(240, 30)">
              <rect
                x="-30"
                y="-10"
                width="60"
                height="20"
                rx="5"
                fill="#FFF7ED"
                stroke="#C2410C"
                strokeWidth="1.2"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#C2410C"
              >
                ROAD WORK
              </text>
            </g>

            {/* Active chosen path */}
            {routeMode === "accessible" && (
              <>
                <path
                  d="M 38 94 L 70 94 L 70 30 L 175 30 L 285 94 L 322 30"
                  fill="none"
                  stroke="#353468"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 38 94 L 70 94 L 70 30 L 175 30"
                  fill="none"
                  stroke="#5654C4"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 175 30 L 285 94 L 322 30"
                  fill="none"
                  stroke="#FFB700"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="122" y="22" fontSize="9" fontWeight="700" fill="#5654C4">
                  1.8% flat
                </text>
                <text x="230" y="76" fontSize="9" fontWeight="700" fill="#80520C">
                  3.2% gentle
                </text>
              </>
            )}

            {routeMode === "steep" && (
              <>
                <path
                  d="M 38 94 L 70 94 L 175 30 L 285 94 L 322 30"
                  fill="none"
                  stroke="#353468"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 38 94 L 70 94 L 175 30"
                  fill="none"
                  stroke="#FF8A2A"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 175 30 L 285 94 L 322 30"
                  fill="none"
                  stroke="#5654C4"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="86" y="54" fontSize="9" fontWeight="700" fill="#9A3412">
                  7.8% steep &gt;&gt;
                </text>
              </>
            )}

            {(routeMode === "stairs" || routeMode === "construction") && (
              <path
                d="M 38 94 L 175 94 L 175 30 L 322 30"
                fill="none"
                stroke="#DB493B"
                strokeWidth="5"
                strokeDasharray="6 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Origin & Destination */}
            <circle cx="38" cy="94" r="6" fill="#FFFFFF" stroke="#5654C4" strokeWidth="3" />
            <circle cx="322" cy="30" r="7" fill="#5654C4" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-ink-secondary">
          <span className="truncate flex items-center gap-1">
            {(routeMode === "stairs" || routeMode === "construction") && (
              <AlertOctagon className="h-3.5 w-3.5 shrink-0 text-[#B63C32]" aria-hidden="true" />
            )}
            {summary.note}
          </span>
          <span className="shrink-0 font-mono text-[10px] text-ink-muted">WCAG AA</span>
        </div>
      </div>
    </div>
  );
}
