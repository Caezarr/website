import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema, FaqSchema } from "@/components/json-ld";
import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Problem, type ProblemItem } from "@/components/sections/problem";
import { Security } from "@/components/sections/security";
import { Stats } from "@/components/sections/stats";
import { localizeHref } from "@/i18n/routes";
import { getT } from "@/i18n/ui";
import { hubPath } from "@/lib/locale-path";
import { buildMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import {
  VS_COPY,
  VS_UI,
  vsLanguages,
  vsPath,
  type VsLocale,
  type VsSlug,
} from "@/lib/vs-pages";

export function vsMetadata(slug: VsSlug, locale: VsLocale): Metadata {
  const { seo } = VS_COPY[slug][locale];
  return buildMetadata(
    { metaTitle: seo.title, metaDescription: seo.description, ogImage: null },
    {
      path: vsPath(slug, locale),
      fallbackTitle: seo.title,
      locale,
      languages: vsLanguages(getSiteUrl(), slug),
    },
  );
}

const linkItems = {
  en: [
    { href: "/workspace", text: "WonkaChat" },
    { href: "/wonka-chat/odoo", text: "Wonka for Odoo" },
    { href: "/integrations/sharepoint", text: "SharePoint integration" },
    { href: "/pricing", text: "Pricing" },
  ],
  fr: [
    { href: "/workspace", text: "WonkaChat" },
    { href: "/wonka-chat/odoo", text: "Wonka pour Odoo" },
    { href: "/integrations/sharepoint", text: "Intégration SharePoint" },
    { href: "/pricing", text: "Tarifs" },
  ],
} as const;

export function VsView({ slug, locale }: { slug: VsSlug; locale: VsLocale }) {
  const c = VS_COPY[slug][locale];
  const ui = VS_UI[locale];
  const t = getT(locale);
  const siteUrl = getSiteUrl();
  // The online diagnostic only exists in French.
  const ctaHref =
    locale === "fr"
      ? `/france/diagnostic?utm_campaign=france&utm_source=vs-${slug}`
      : localizeHref("/contact", locale);
  const trackType = locale === "fr" ? "france" : "general";
  const problemItems: ProblemItem[] = [
    { tag: "h2", content: c.problem.heading },
    ...c.problem.paragraphs.map((content) => ({ tag: "p" as const, content })),
  ];

  return (
    <>
      <FaqSchema items={c.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))} />
      <BreadcrumbSchema
        items={[
          { name: "Wonka AI", url: `${siteUrl}${locale === "fr" ? "/fr" : ""}` },
          {
            name: locale === "fr" ? "Comparatifs" : "Comparisons",
            url: `${siteUrl}${hubPath("comparisons", locale)}`,
          },
          { name: `Wonka vs ${c.competitor}`, url: `${siteUrl}${vsPath(slug, locale)}` },
        ]}
      />
      <Hero
        data={{ awardBadge: t("home.hero.awardBadge"), ...c.hero }}
        ctaHref={ctaHref}
        ctaLabel={ui.cta}
        meetingTrackType={trackType}
        locale={locale}
      />
      <Problem id="problem" items={problemItems} />

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mb-12 rounded-lg border border-border bg-mid-gray p-6 md:p-8">
          <h2 className="type-h4 mb-6">{c.fit.heading}</h2>
          <ul className="space-y-4 type-body">
            {c.fit.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span className="text-green-600" aria-hidden>✓</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-12 rounded-lg border border-border bg-mid-gray p-6 md:p-8">
          <h2 className="type-h4 mb-6">{ui.table}</h2>
          <div className="overflow-hidden rounded-lg border border-border bg-background">
            {/* On phones each row stacks, so the Wonka column is never off-screen. */}
            <table className="block w-full text-left md:table">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-border bg-text/[0.03]">
                  {c.table.headers.map((header, i) => (
                    <th
                      key={header}
                      scope="col"
                      className={`px-5 py-4 type-paragraph-m-bold ${i === 1 ? "text-text/50" : i === 2 ? "text-accent" : ""}`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {c.table.rows.map(([label, competitor, wonka]) => (
                  <tr key={label} className="block border-b border-border px-5 py-4 last:border-b-0 md:table-row md:p-0">
                    <th scope="row" className="block pb-2 type-paragraph-m-bold md:table-cell md:px-5 md:py-4">{label}</th>
                    <td className="block type-paragraph-m text-text/60 md:table-cell md:px-5 md:py-4">
                      <span className="md:hidden">{c.competitor}{ui.colon}</span>
                      {competitor}
                    </td>
                    <td className="block pt-1 type-paragraph-m md:table-cell md:px-5 md:py-4">
                      <span className="text-accent md:hidden">Wonka{ui.colon}</span>
                      {wonka}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 type-paragraph-s text-text/60">{ui.checked}</p>
        </div>

        <div className="mb-12 rounded-lg border border-border bg-background p-6 md:p-8">
          <h2 className="type-h4 mb-6">{c.security.heading}</h2>
          <p className="type-body mb-4">{c.security.wonka}</p>
          <p className="type-paragraph-m text-text/60">{c.security.competitor}</p>
        </div>

        <div className="mb-12">
          <h2 className="type-h4 mb-6">{ui.proof}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {ui.proofs.map((proof) => (
              <div key={proof.href} className="rounded-lg border border-border bg-background p-6">
                <h3 className="type-h6 mb-3">{proof.title}</h3>
                <p className="type-paragraph-m text-text/70">{proof.text}</p>
                <Link
                  href={proof.href}
                  className="mt-4 inline-block type-paragraph-m-bold text-accent hover:underline"
                >
                  {ui.proofLink} →
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 rounded-lg border border-border bg-mid-gray p-6 md:p-8">
          <h2 className="type-h4 mb-6">{ui.faq}</h2>
          <div className="space-y-6">
            {c.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="type-paragraph-m-bold mb-2">{faq.q}</h3>
                <p className="type-paragraph-m text-text/60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h2 className="type-h4 mb-4">{ui.links}</h2>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 type-paragraph-m">
            {linkItems[locale].map((link) => (
              <li key={link.href}>
                <Link href={localizeHref(link.href, locale)} className="text-accent hover:underline">
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats id="stats" />
      <div className="pb-20 md:pb-24">
        <Security
          id="security"
          data={{ eyebrow: null, heading: ui.securityBanner, body: null }}
          locale={locale}
        />
      </div>
      <Cta
        id="get-started"
        data={{ heading: ui.finalHeading, body: ui.finalBody }}
        meetingUrl={ctaHref}
        meetingLabel={ui.cta}
        meetingTrackType={trackType}
        showImage={false}
        locale={locale}
      />
    </>
  );
}
