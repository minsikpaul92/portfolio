import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { ALL_PROJECTS, ALL_PROJECTS_MAP } from "@/data/projects";

export function generateStaticParams() {
  return ALL_PROJECTS.filter((p) => p.slug !== "leadmanager").map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = ALL_PROJECTS_MAP[slug];
  if (!project || project.slug === "leadmanager") {
    return { title: "Project Not Found | Minsik Kim" };
  }
  return {
    title: `${project.title} | Minsik Kim`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1 || slug === "leadmanager") notFound();

  const project = ALL_PROJECTS[index];
  const prevItem = ALL_PROJECTS[(index - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const nextItem = ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length];

  const getHref = (s: string) => (s === "leadmanager" ? "/work/leadmanager" : `/projects/${s}`);

  return (
    <CaseStudyView
      project={project}
      prevProject={{ title: prevItem.title, href: getHref(prevItem.slug) }}
      nextProject={{ title: nextItem.title, href: getHref(nextItem.slug) }}
    />
  );
}
