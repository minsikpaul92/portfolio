"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Sparkles } from "lucide-react";

type Formation = "milkyway" | "tree";

interface StarParticle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  r: number;
  phase: number;
  isGuest: boolean;
}

function makeTarget(index: number, total: number, formation: Formation, w: number, h: number) {
  if (formation === "tree") {
    const row = (index % total) / total;
    const spread = row * 78;
    const angle = ((index * 137.5) % 360) * (Math.PI / 180);
    return {
      tx: w * 0.5 + Math.cos(angle) * spread * 0.85,
      ty: h * 0.16 + row * h * 0.68,
    };
  }
  const t = (index / total) * Math.PI * 2;
  const band = ((index * 31) % 24) - 12;
  return {
    tx: w * (0.14 + (index / total) * 0.72),
    ty: h * 0.52 + Math.sin(t * 1.4) * (h * 0.18) + band,
  };
}

export function StarlightPreview() {
  const [mode, setMode] = useState<"interactive" | "screenshot">("interactive");
  const [formation, setFormation] = useState<Formation>("milkyway");
  const [paused, setPaused] = useState(false);
  const [guestCount, setGuestCount] = useState(42);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<StarParticle[]>([]);

  useEffect(() => {
    const w = 480;
    const h = 160;
    if (starsRef.current.length === 0) {
      const initial: StarParticle[] = Array.from({ length: 42 }, (_, i) => {
        const target = makeTarget(i, 42, formation, w, h);
        return {
          x: target.tx,
          y: target.ty,
          tx: target.tx,
          ty: target.ty,
          r: (i % 3) * 0.6 + 1.4,
          phase: i * 0.45,
          isGuest: false,
        };
      });
      starsRef.current = initial;
    } else {
      const len = starsRef.current.length;
      starsRef.current.forEach((star, i) => {
        const target = makeTarget(i, len, formation, w, h);
        star.tx = target.tx;
        star.ty = target.ty;
      });
    }
  }, [formation, guestCount]);

  useEffect(() => {
    if (mode !== "interactive") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, w * 0.6);
      grad.addColorStop(0, "#171a2d");
      grad.addColorStop(1, "#060a0e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      tick += 0.04;
      for (const s of starsRef.current) {
        if (!paused && !prefersReduced) {
          s.x += (s.tx - s.x) * 0.08;
          s.y += (s.ty - s.y) * 0.08;
        } else {
          s.x = s.tx;
          s.y = s.ty;
        }

        const alpha =
          paused || prefersReduced ? 0.9 : 0.6 + 0.4 * Math.sin(tick + s.phase);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.isGuest ? s.r + 1.1 : s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.isGuest
          ? `rgba(255, 232, 163, ${alpha})`
          : `rgba(245, 211, 128, ${alpha})`;
        ctx.fill();
      }

      if (!paused && !prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode, paused, formation, guestCount]);

  const spawnGuestStar = (customX?: number, customY?: number) => {
    const w = 480;
    const h = 160;
    const nextIndex = starsRef.current.length;
    const target = makeTarget(nextIndex, nextIndex + 1, formation, w, h);
    starsRef.current.push({
      x: customX ?? w * 0.5,
      y: customY ?? h * 0.9,
      tx: target.tx,
      ty: target.ty,
      r: 2.3,
      phase: nextIndex * 0.3,
      isGuest: true,
    });
    setGuestCount(starsRef.current.length);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle/70">
      <div className="flex items-center justify-between border-b border-border bg-surface px-3 py-2">
        <span className="font-mono text-[11px] font-medium text-ink-secondary">
          Starlight · Live Stage Canvas
        </span>
        <div
          role="tablist"
          aria-label="Starlight preview mode"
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
        <div className="relative h-56 w-full bg-[#060a0e]">
          <Image
            src="/media/starlight/og-image.png"
            alt="Starlight stage show visual preview"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      ) : (
        <div className="relative flex h-56 flex-col justify-between bg-[#060a0e] p-3 text-[#F6F4EE]">
          <canvas
            ref={canvasRef}
            width={480}
            height={160}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 480;
              const y = ((e.clientY - rect.top) / rect.height) * 160;
              spawnGuestStar(x, y);
            }}
            className="absolute inset-0 h-full w-full cursor-pointer"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
            <span className="rounded-full border border-[#f5d380]/30 bg-[#111321]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#f5d380]">
              Checked In: {guestCount} / 60 (Dec 18 Event)
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#f5d380]/35 bg-[#111321]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#f6f4ee] hover:border-[#f5d380]"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3 text-[#f5d380]" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#f5d380]" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto inline-flex rounded-lg border border-white/15 bg-[#111321]/85 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setFormation("milkyway")}
                className={`rounded-md px-2 py-0.5 font-medium ${
                  formation === "milkyway"
                    ? "bg-[#f5d380] text-[#171206]"
                    : "text-[#c5c9dd] hover:text-white"
                }`}
              >
                Milky Way
              </button>
              <button
                type="button"
                onClick={() => setFormation("tree")}
                className={`rounded-md px-2 py-0.5 font-medium ${
                  formation === "tree"
                    ? "bg-[#f5d380] text-[#171206]"
                    : "text-[#c5c9dd] hover:text-white"
                }`}
              >
                Tree Morph
              </button>
            </div>

            <button
              type="button"
              onClick={() => spawnGuestStar()}
              className="pointer-events-auto inline-flex items-center gap-1 rounded-lg bg-[#f5d380] px-2.5 py-1 text-[11px] font-semibold text-[#171206] hover:bg-[#ffdf8e]"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              QR Check-in
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
