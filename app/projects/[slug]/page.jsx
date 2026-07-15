import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { catalog } from "@/components/catalog";

// static export: prerender one page per project in the catalog
export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = catalog.find((e) => e.slug === slug);
  return {
    title: `Salwa Karroum — ${entry?.title ?? "project"}`,
    description: entry?.blurb,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  if (!catalog.some((e) => e.slug === slug)) notFound();
  return <ProjectDetail slug={slug} />;
}
