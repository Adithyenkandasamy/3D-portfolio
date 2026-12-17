import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentExperiments,
  getExperimentBySlug,
  getPublishedExperiments,
} from "@/data/experiments";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ExperimentDetail } from "@/components/playground/ExperimentDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedExperiments().map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    return {
      title: "Experiment Not Found — ADITHYEN®",
    };
  }

  return {
    title: `${experiment.name} — Playground`,
    description: experiment.description,
    alternates: {
      canonical: `/playground/${experiment.slug}`,
    },
    openGraph: {
      title: `${experiment.name} — ${SITE_CONFIG.shortName} Playground`,
      description: experiment.tagline,
      type: "article",
      url: `/playground/${experiment.slug}`,
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: `${experiment.name} — ${SITE_CONFIG.shortName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${experiment.name} — ${SITE_CONFIG.shortName} Playground`,
      description: experiment.tagline,
      images: [SITE_CONFIG.ogImage],
    },
  };
}

export default async function ExperimentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  const { prev, next } = getAdjacentExperiments(slug);

  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: experiment.name,
    description: experiment.description,
    url: `${SITE_CONFIG.url}/playground/${experiment.slug}`,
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
        <ExperimentDetail experiment={experiment} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
