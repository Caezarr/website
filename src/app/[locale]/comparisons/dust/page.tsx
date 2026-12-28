import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { VS_LOCALES } from "@/lib/vs-pages";
import { VsView, vsMetadata } from "@/views/vs";

export const dynamic = "force-static";

interface PageProps { params: Promise<{ locale: Locale }> }

export async function generateStaticParams() {
  return VS_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return vsMetadata("dust", locale === "fr" ? "fr" : "en");
}

export default async function DustVsPage({ params }: PageProps) {
  const { locale } = await params;
  return <VsView slug="dust" locale={locale === "fr" ? "fr" : "en"} />;
}
