export type CapabilityLens =
  | "all"
  | "ai"
  | "civic"
  | "collab"
  | "systems"
  | "interactive";

export interface LensDefinition {
  id: CapabilityLens;
  label: string;
  shortLabel: string;
}

export const CAPABILITY_LENSES: LensDefinition[] = [
  { id: "all", label: "All", shortLabel: "All" },
  { id: "ai", label: "AI", shortLabel: "AI" },
  { id: "civic", label: "Civic & Safety", shortLabel: "Civic" },
  { id: "collab", label: "Team", shortLabel: "Team" },
  { id: "systems", label: "Production", shortLabel: "Production" },
  { id: "interactive", label: "Interactive", shortLabel: "Interactive" },
];

export type ProjectCategory = "all" | "work" | "hackathon" | "project";

export interface CategoryDefinition {
  id: ProjectCategory;
  label: string;
}

export const PROJECT_CATEGORIES: CategoryDefinition[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "hackathon", label: "Hackathons" },
  { id: "project", label: "Projects" },
];
