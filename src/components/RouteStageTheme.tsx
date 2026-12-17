"use client";

import { useEffect } from "react";
import { applyStageTheme, type ProjectStageTheme } from "@/lib/stageTheme";

export function RouteStageTheme({ theme }: { theme: ProjectStageTheme }) {
  useEffect(() => {
    applyStageTheme(theme);
    return () => {
      applyStageTheme(null);
    };
  }, [theme]);

  return null;
}
