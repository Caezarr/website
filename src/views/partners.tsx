import type { Metadata } from "next";
import { PartnersPage } from "@/components/pages/partners/partners-page";
import { buildMetadata } from "@/lib/seo";
import { PARTNERS_COPY } from "@/views/copy/partners";

export function partnersMetadata(): Metadata {
  const { seo } = PARTNERS_COPY;
  return buildMetadata(
    { metaTitle: seo.title, metaDescription: seo.description, ogImage: null },
    { path: "/partners" },
  );
}

export function PartnersView() {
  return <PartnersPage />;
}