"use client";

import React from "react";
import { GolditoPreview } from "@/components/previews/GolditoPreview";
import { PairPocketPreview } from "@/components/previews/PairPocketPreview";
import { RollTOPreview } from "@/components/previews/RollTOPreview";
import { StarlightPreview } from "@/components/previews/StarlightPreview";

export function ProjectMiniPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "goldito":
      return <GolditoPreview />;
    case "pairpocket":
      return <PairPocketPreview />;
    case "rollto":
      return <RollTOPreview />;
    case "starlight":
      return <StarlightPreview />;
    default:
      return null;
  }
}
