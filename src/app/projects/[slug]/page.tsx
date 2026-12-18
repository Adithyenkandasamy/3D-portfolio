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
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site";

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
    title: project.name,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${SITE_CONFIG.shortName}`,
      description: project.tagline,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${SITE_CONFIG.shortName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${SITE_CONFIG.shortName}`,
      description: project.tagline,
      images: [SITE_CONFIG.ogImage],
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

  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `${SITE_CONFIG.url}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
    },
  };

  return (
    <div className="min-h-screen bg-[var(--bg-cream)] text-[var(--text-charcoal)]">
      <JsonLd data={creativeWorkLd} />
      <Navbar />
      <main id="main-content">
        <ProjectCaseStudy project={project} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
