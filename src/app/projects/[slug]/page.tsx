import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getPublishedProjects,
} from "@/data/projects";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — ADITHYEN®",
    };
  }

  return {
    title: `${project.name} — ADITHYEN®`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ADITHYEN®`,
      description: project.tagline,
      type: "article",
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <div className="min-h-screen bg-[var(--bg-cream)] text-[var(--text-charcoal)]">
      <Navbar />
      <main>
        <ProjectCaseStudy project={project} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
