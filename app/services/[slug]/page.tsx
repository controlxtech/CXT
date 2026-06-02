import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_MAP, SERVICE_SLUGS } from "@/lib/services";
import ServiceSubPageClient from "./ServiceSubPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES_MAP[slug];
  if (!s) return {};
  return { title: s.metaTitle, description: s.metaDescription };
}

export async function generateStaticParams() {
  return SERVICE_SLUGS.map(slug => ({ slug }));
}

export default async function ServiceSubPage({ params }: PageProps) {
  const { slug } = await params;
  if (!SERVICE_SLUGS.includes(slug)) notFound();
  return <ServiceSubPageClient slug={slug} />;
}
