export interface ProjectStageTheme {
  pageBg: string;
  pageSurface: string;
  pageSurfaceSubtle: string;
  pageInk: string;
  pageInkSecondary: string;
  pageInkMuted: string;
  pageBorder: string;
  pageBorderStrong: string;
  pageAccent: string;
  pageAccentSoft: string;
  pageAccentBorder: string;
  pageAccentOn: string;
  pageGlow: string;
  isDark: boolean;
}

export interface StageAuraPair {
  topColor: string;
  bottomColor: string;
}

export const LIGHT_NEUTRAL_THEME: ProjectStageTheme = {
  pageBg: "#F3F2EE",
  pageSurface: "#E9E7E0",
  pageSurfaceSubtle: "#DFDDD4",
  pageInk: "#1C1D20",
  pageInkSecondary: "#52555C",
  pageInkMuted: "#6B6F78",
  pageBorder: "#DCD9CF",
  pageBorderStrong: "#C2BFB4",
  pageAccent: "#1C1D20",
  pageAccentSoft: "#EFEFF0",
  pageAccentBorder: "#D3D5DA",
  pageAccentOn: "#FFFFFF",
  pageGlow: "rgba(28, 29, 32, 0.06)",
  isDark: false,
};

export const DARK_NEUTRAL_THEME: ProjectStageTheme = {
  pageBg: "#0C0D10",
  pageSurface: "#15171C",
  pageSurfaceSubtle: "#1E2129",
  pageInk: "#F4F4F2",
  pageInkSecondary: "#A4A8B3",
  pageInkMuted: "#848994",
  pageBorder: "#262932",
  pageBorderStrong: "#3B404F",
  pageAccent: "#F4F4F2",
  pageAccentSoft: "#1D1F24",
  pageAccentBorder: "#333742",
  pageAccentOn: "#111215",
  pageGlow: "rgba(244, 244, 242, 0.08)",
  isDark: true,
};

export function getNeutralStageTheme(): ProjectStageTheme {
  if (typeof document !== "undefined") {
    const scheme = document
      .querySelector('meta[name="color-scheme"]')
      ?.getAttribute("content");
    if (scheme === "dark") return DARK_NEUTRAL_THEME;
    if (
      scheme !== "light" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return DARK_NEUTRAL_THEME;
    }
  }
  return LIGHT_NEUTRAL_THEME;
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const num = Number.parseInt(
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.slice(0, 6),
    16
  );
  if (Number.isNaN(num)) return [243, 242, 238];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function lerpHex(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = parseHex(hexA);
  const [r2, g2, b2] = parseHex(hexB);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return (
    "#" +
    [r, g, b]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function channelToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export function hexLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

function withRgba(hex: string, alpha: number): string {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function blendStageThemes(
  a: ProjectStageTheme,
  b: ProjectStageTheme,
  rawT: number
): ProjectStageTheme {
  const t = Math.max(0, Math.min(1, rawT));
  if (t <= 0.005) return a;
  if (t >= 0.995) return b;

  const pageBg = lerpHex(a.pageBg, b.pageBg, t);
  const pageSurface = lerpHex(a.pageSurface, b.pageSurface, t);
  const pageSurfaceSubtle = lerpHex(a.pageSurfaceSubtle, b.pageSurfaceSubtle, t);
  const pageBorder = lerpHex(a.pageBorder, b.pageBorder, t);
  const pageBorderStrong = lerpHex(a.pageBorderStrong, b.pageBorderStrong, t);
  const pageAccent = lerpHex(a.pageAccent, b.pageAccent, t);
  const pageAccentSoft = lerpHex(a.pageAccentSoft, b.pageAccentSoft, t);
  const pageAccentBorder = lerpHex(a.pageAccentBorder, b.pageAccentBorder, t);

  const bgLum = hexLuminance(pageBg);
  const isDark = bgLum < 0.18;

  // Keep ink contrast crisp (>= 4.5:1) across light-to-dark chapter transitions
  const inkDonor = isDark
    ? b.isDark
      ? b
      : a.isDark
        ? a
        : DARK_NEUTRAL_THEME
    : !b.isDark
      ? b
      : !a.isDark
        ? a
        : LIGHT_NEUTRAL_THEME;

  const accentLum = hexLuminance(pageAccent);
  const pageAccentOn = accentLum < 0.42 ? "#FFFFFF" : "#141517";

  return {
    pageBg,
    pageSurface,
    pageSurfaceSubtle,
    pageInk: inkDonor.pageInk,
    pageInkSecondary: inkDonor.pageInkSecondary,
    pageInkMuted: inkDonor.pageInkMuted,
    pageBorder,
    pageBorderStrong,
    pageAccent,
    pageAccentSoft,
    pageAccentBorder,
    pageAccentOn,
    pageGlow: withRgba(pageAccent, isDark ? 0.18 : 0.14),
    isDark,
  };
}

const STAGE_VARS: Array<[string, keyof Omit<ProjectStageTheme, "isDark">]> = [
  ["--bg", "pageBg"],
  ["--surface", "pageSurface"],
  ["--surface-subtle", "pageSurfaceSubtle"],
  ["--ink", "pageInk"],
  ["--ink-secondary", "pageInkSecondary"],
  ["--ink-muted", "pageInkMuted"],
  ["--border", "pageBorder"],
  ["--border-strong", "pageBorderStrong"],
  ["--accent", "pageAccent"],
  ["--accent-strong", "pageAccent"],
  ["--accent-soft", "pageAccentSoft"],
  ["--accent-border", "pageAccentBorder"],
  ["--accent-on", "pageAccentOn"],
  ["--accent-glow", "pageGlow"],
];

export function applyStageTheme(
  theme: ProjectStageTheme | null,
  aura?: StageAuraPair | null
) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  if (!theme) {
    for (const [cssVar] of STAGE_VARS) {
      root.style.removeProperty(cssVar);
    }
    root.style.removeProperty("--stage-aura-top");
    root.style.removeProperty("--stage-aura-bottom");
    delete root.dataset.stageMood;
    return;
  }

  for (const [cssVar, key] of STAGE_VARS) {
    root.style.setProperty(cssVar, theme[key]);
  }
  if (aura) {
    root.style.setProperty("--stage-aura-top", withRgba(aura.topColor, 0.24));
    root.style.setProperty("--stage-aura-bottom", withRgba(aura.bottomColor, 0.24));
  } else {
    root.style.removeProperty("--stage-aura-top");
    root.style.removeProperty("--stage-aura-bottom");
  }
  root.dataset.stageMood = theme.isDark ? "dark" : "light";
}
