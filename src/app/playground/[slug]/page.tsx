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
    title: `${experiment.name} — Playground | ADITHYEN®`,
    description: experiment.description,
    alternates: {
      canonical: `/playground/${experiment.slug}`,
    },
    openGraph: {
      title: `${experiment.name} — ADITHYEN® Playground`,
      description: experiment.tagline,
      type: "article",
      url: `/playground/${experiment.slug}`,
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

  return (
    <div className="min-h-screen bg-[var(--bg-cream)] text-[var(--text-charcoal)]">
      <Navbar />
      <main>
        <ExperimentDetail experiment={experiment} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
