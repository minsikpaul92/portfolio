import React from "react";
import { ArrowRight } from "lucide-react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

const LAYER_LABELS: Record<ArchitectureNode["layer"], string> = {
  client: "Client Layer",
  api: "Service & Guardrails",
  ai: "AI & Routing Engine",
  data: "Storage & State",
};

export function ArchitectureDiagram({
  summary,
  nodes,
  edges,
}: {
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}) {
  return (
    <div className="rounded-2xl bg-surface p-6 sm:p-8 space-y-5">
      <div className="space-y-1.5">
        <h2 className="font-display text-xl font-bold text-ink">System Architecture</h2>
        <p className="text-sm text-ink-secondary">{summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="flex flex-col justify-between rounded-xl bg-bg p-4"
          >
            <span className="text-xs font-semibold text-accent">
              {LAYER_LABELS[node.layer]}
            </span>
            <div className="mt-2 space-y-0.5">
              <div className="font-display text-base font-bold text-ink">{node.label}</div>
              <div className="text-xs text-ink-secondary leading-snug">{node.sublabel}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {edges.map((edge) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);
          return (
            <div
              key={`${edge.from}-${edge.to}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-bg px-3 py-1 text-xs text-ink-secondary"
            >
              <span className="font-semibold text-ink">{fromNode?.label ?? edge.from}</span>
              <ArrowRight className="h-3 w-3 text-accent" aria-hidden="true" />
              <span className="font-semibold text-ink">{toNode?.label ?? edge.to}</span>
              <span className="text-ink-muted">({edge.label})</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
