"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type AccentKey =
  | "default"
  | "goldito"
  | "pairpocket"
  | "rollto"
  | "starlight"
  | "leadmanager"
  | "codexperts"
  | "jd-classifier"
  | "openphotocleaner"
  | "figureout"
  | "quietly"
  | "safespot"
  | "venusta";

export interface AccentMeta {
  key: AccentKey;
  label: string;
  swatchLight: string;
  swatchDark: string;
}

export const ACCENT_META: Record<AccentKey, AccentMeta> = {
  default: { key: "default", label: "Portfolio", swatchLight: "#1C1D20", swatchDark: "#F4F4F2" },
  goldito: { key: "goldito", label: "Goldito", swatchLight: "#2D6A4F", swatchDark: "#52B788" },
  pairpocket: { key: "pairpocket", label: "PairPocket", swatchLight: "#2563EB", swatchDark: "#60A5FA" },
  rollto: { key: "rollto", label: "RollTO", swatchLight: "#5654C4", swatchDark: "#8E8CF2" },
  starlight: { key: "starlight", label: "Starlight", swatchLight: "#9A6B06", swatchDark: "#F5D380" },
  leadmanager: { key: "leadmanager", label: "LeadManager CA", swatchLight: "#0F766E", swatchDark: "#2DD4BF" },
  codexperts: { key: "codexperts", label: "codeXperts", swatchLight: "#B80F0A", swatchDark: "#F87171" },
  "jd-classifier": { key: "jd-classifier", label: "JD Classifier", swatchLight: "#047857", swatchDark: "#34D399" },
  openphotocleaner: { key: "openphotocleaner", label: "OpenPhotoCleaner", swatchLight: "#0369A1", swatchDark: "#38BDF8" },
  figureout: { key: "figureout", label: "FigureOut", swatchLight: "#B45309", swatchDark: "#FBBF24" },
  quietly: { key: "quietly", label: "Quietly", swatchLight: "#6D28D9", swatchDark: "#A78BFA" },
  safespot: { key: "safespot", label: "SafeSpot", swatchLight: "#C2410C", swatchDark: "#FB923C" },
  venusta: { key: "venusta", label: "Venusta Studio", swatchLight: "#334155", swatchDark: "#94A3B8" },
};

interface AccentContextValue {
  activeAccent: AccentKey;
  lockedAccent: AccentKey | null;
  previewAccent: (key: AccentKey) => void;
  clearPreview: () => void;
  lockAccent: (key: AccentKey | null) => void;
}

const AccentContext = createContext<AccentContextValue>({
  activeAccent: "default",
  lockedAccent: null,
  previewAccent: () => {},
  clearPreview: () => {},
  lockAccent: () => {},
});

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [hoveredAccent, setHoveredAccent] = useState<AccentKey | null>(null);
  const [lockedAccent, setLockedAccent] = useState<AccentKey | null>(null);

  const activeAccent: AccentKey = hoveredAccent ?? lockedAccent ?? "default";

  useEffect(() => {
    document.documentElement.dataset.accent = activeAccent;
  }, [activeAccent]);

  const previewAccent = useCallback((key: AccentKey) => {
    setHoveredAccent(key);
  }, []);

  const clearPreview = useCallback(() => {
    setHoveredAccent(null);
  }, []);

  const lockAccent = useCallback((key: AccentKey | null) => {
    setLockedAccent(key);
  }, []);

  return (
    <AccentContext.Provider
      value={{ activeAccent, lockedAccent, previewAccent, clearPreview, lockAccent }}
    >
      {/* Ambient accent wash across top of viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] accent-transition"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% -10%, var(--accent-glow), transparent 72%)",
        }}
      />
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  return useContext(AccentContext);
}

export function RouteAccentLock({ accent }: { accent: AccentKey }) {
  const { lockAccent, clearPreview } = useAccent();

  useEffect(() => {
    clearPreview();
    lockAccent(accent);
    return () => {
      lockAccent(null);
    };
  }, [accent, lockAccent, clearPreview]);

  return null;
}
