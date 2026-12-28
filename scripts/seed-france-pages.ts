/**
 * Seed France SEO comparison pages (Dust, Langdock)
 * Usage: bun ./scripts/seed-france-pages.ts
 */

import { createClient } from "next-sanity";
import { readFileSync } from "fs";
import { resolve } from "path";
import { VS_COPY, VS_SLUGS, type VsLocale } from "../src/lib/vs-pages";

const envPath = resolve(process.cwd(), ".env");
try {
  for (const line of readFileSync(envPath, "utf-8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    const val = t.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
} catch {}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2026-03-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

// Helpers
let _k = 0;
const k = () => `k${++_k}`;

const p = (text: string) => ({
  _type: "block", _key: k(), style: "normal", markDefs: [],
  children: [{ _type: "span", _key: k(), text, marks: [] }],
});

const h2 = (text: string) => ({
  _type: "block", _key: k(), style: "h2", markDefs: [],
  children: [{ _type: "span", _key: k(), text, marks: [] }],
});

const faq = (q: string, a: string) => ({ _type: "faqItem", _key: k(), question: q, answer: a });
const slug = (s: string) => ({ _type: "slug", current: s });
const seo = (title: string, desc: string) => ({ _type: "seo", metaTitle: title, metaDescription: desc });

// Same copy as the live /vs pages, so the two cannot drift apart
const comparisons = VS_SLUGS.map((pageSlug) => {
  const localized = (lang: VsLocale) => {
    const copy = VS_COPY[pageSlug][lang];
    return {
      title: copy.hero.title,
      competitor: copy.competitor,
      excerpt: copy.seo.description,
      tags: [pageSlug, "odoo", "sharepoint"],
      body: [
        h2(copy.problem.heading),
        ...copy.problem.paragraphs.map(p),
        h2(copy.fit.heading),
        ...copy.fit.bullets.map(p),
        h2(copy.security.heading),
        p(copy.security.wonka),
        p(copy.security.competitor),
      ],
      faq: copy.faqs.map((item) => faq(item.q, item.a)),
      seo: seo(copy.seo.title, copy.seo.description),
    };
  };
  return { slug: pageSlug, en: localized("en"), fr: localized("fr") };
});

async function seed() {
  console.log("Seeding France SEO comparison pages...");
  
  for (const comparison of comparisons) {
    for (const lang of ["en", "fr"] as const) {
      const content = comparison[lang];
      const docId = `comparison-${comparison.slug}-${lang}`;
      
      const doc = {
        _id: docId,
        _type: "comparisonPage",
        language: lang,
        title: content.title,
        slug: slug(comparison.slug),
        competitor: content.competitor,
        excerpt: content.excerpt,
        body: content.body,
        tags: content.tags,
        faq: content.faq,
        seo: content.seo,
      };
      
      try {
        await client.createOrReplace(doc);
        console.log(`✓ Created ${lang.toUpperCase()} comparison: ${comparison.slug}`);
      } catch (error) {
        console.error(`✗ Failed to create ${lang.toUpperCase()} ${comparison.slug}:`, error);
      }
    }
  }
  
  console.log("\nDone!");
}

seed().catch(console.error);
