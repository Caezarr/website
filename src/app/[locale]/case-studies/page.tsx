import type { Metadata } from "next";
import { sanityFetch } from "@sanity/lib/live";
import { CASE_STUDIES_QUERY } from "@sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { hubPath, itemPath } from "@/lib/locale-path";
import { HubPopularLinks } from "@/components/sections/hub-popular-links";
import { getHubPopularLinks } from "@/lib/hub-popular-links";
import type { Locale } from "@/i18n/config";
import type { CaseStudy } from "@/lib/types";

export const dynamic = "force-static";

interface PageProps { params: Promise<{ locale: Locale }> }

const copy = {
  en: {
    eyebrow: "Customer proof",
    title: "How teams deploy private AI with Wonka",
    subtitle: "Real workflows, connected systems and measurable outcomes from companies adopting private enterprise AI.",
    proof: "What you will find here",
    all: "Customer stories",
    popular: "Deployment guides",
    empty: "Case studies are coming soon. In the meantime, explore integrations and AI agent workflows.",
    metrics: ["Private deployment", "Connected stack", "Measurable workflow", "Human oversight"],
    explainer: "Each story covers a real deployment: the systems we connected, the teams involved, the work that was automated and the result they measured.",
    evaluationTitle: "How a good deployment starts",
    evaluationBody: "Start with one precise task. Connect the systems your team already trusts, decide who validates the AI's answers, then measure whether the work gets faster, safer or easier to repeat.",
    adoptionBody: "Before you launch, agree on three things: which team owns the project, which permissions protect your data, and which number will tell you it works.",
    evaluationPoints: ["One precise task", "Trusted systems, connected", "A result you can measure"],
    seo: {
      metaTitle: "Private AI Case Studies | Wonka AI",
      metaDescription: "Explore Wonka AI case studies showing private enterprise AI deployments, connected workflows and measurable business outcomes.",
      ogImage: null,
    },
  },
  fr: {
    eyebrow: "Cas clients",
    title: "Comment les équipes déploient l'IA privée avec Wonka",
    subtitle: "Workflows réels, systèmes connectés et résultats mesurables d'entreprises qui adoptent l'IA privée.",
    proof: "Ce que vous y trouverez",
    all: "Cas clients",
    popular: "Guides de déploiement",
    empty: "Les cas clients arrivent bientôt. En attendant, explorez les intégrations et workflows d'agents IA.",
    metrics: ["Déploiement privé", "Stack connectée", "Workflow mesurable", "Validation humaine"],
    explainer: "Chaque cas présente un déploiement réel : les outils connectés, les équipes concernées, le travail automatisé et le résultat mesuré.",
    evaluationTitle: "Comment démarre un bon déploiement",
    evaluationBody: "Partez d'une tâche précise. Connectez les outils auxquels vos équipes font déjà confiance, décidez qui valide les réponses de l'IA, puis mesurez si le travail devient plus rapide, plus sûr ou plus facile à répéter.",
    adoptionBody: "Avant de vous lancer, mettez-vous d'accord sur trois points : quelle équipe porte le projet, quels droits d'accès protègent vos données et quel chiffre vous dira que cela fonctionne.",
    evaluationPoints: ["Une tâche précise", "Des outils fiables, connectés", "Un résultat mesurable"],
    seo: {
      metaTitle: "Cas clients IA privée | Wonka AI",
      metaDescription: "Découvrez des cas clients Wonka sur l'IA privée en entreprise, les workflows connectés et les résultats métier mesurables.",
      ogImage: null,
    },
  },
  nl: {
    eyebrow: "Klantcases",
    title: "Hoe teams private AI uitrollen met Wonka",
    subtitle: "Echte workflows, gekoppelde systemen en meetbare resultaten van bedrijven die private enterprise AI adopteren.",
    proof: "Wat u hier vindt",
    all: "Klantcases",
    popular: "Deploymentgidsen",
    empty: "Klantcases komen binnenkort. Bekijk intussen integraties en AI-agent workflows.",
    metrics: ["Private deployment", "Gekoppelde stack", "Meetbare workflow", "Menselijke controle"],
    explainer: "Elke case beschrijft een echte uitrol: de gekoppelde systemen, de betrokken teams, het geautomatiseerde werk en het gemeten resultaat.",
    evaluationTitle: "Hoe een goede uitrol begint",
    evaluationBody: "Begin met één afgebakende taak. Koppel de systemen waarop uw team al vertrouwt, bepaal wie de antwoorden van de AI valideert en meet daarna of het werk sneller, veiliger of makkelijker herhaalbaar wordt.",
    adoptionBody: "Maak vóór de start drie afspraken: welk team het project draagt, welke rechten uw data beschermen en welk cijfer u vertelt dat het werkt.",
    evaluationPoints: ["Eén afgebakende taak", "Betrouwbare systemen, gekoppeld", "Een meetbaar resultaat"],
    seo: {
      metaTitle: "Private AI-klantcases | Wonka AI",
      metaDescription: "Bekijk Wonka AI-klantcases over private enterprise AI, gekoppelde workflows en meetbare bedrijfsresultaten.",
      ogImage: null,
    },
  },
} satisfies Record<Locale, { eyebrow: string; title: string; subtitle: string; proof: string; all: string; popular: string; empty: string; metrics: string[]; explainer: string; evaluationTitle: string; evaluationBody: string; adoptionBody: string; evaluationPoints: string[]; seo: { metaTitle: string; metaDescription: string; ogImage: null } }>;

/** Shown when Sanity has no case study in this language. The stories themselves are in English. */
const fallbackCases: Record<Locale, { slug: string; name: string; sector: string; headline: string; results: string[] }[]> = {
  en: [
    {
      slug: "itzu",
      name: "itzu",
      sector: "Recruitment & HR",
      headline: "How itzu empowers every employee with personal AI assistants",
      results: ["100% employee adoption", "Several hours saved per employee every week"],
    },
    {
      slug: "n-allo",
      name: "N-allo (Engie)",
      sector: "Energy & Utilities",
      headline: "N-allo cuts support email time by 50% with AI agents",
      results: ["50% less time spent on support emails", "Team of more than 70 employees"],
    },
  ],
  fr: [
    {
      slug: "itzu",
      name: "itzu",
      sector: "Recrutement et RH",
      headline: "Un assistant IA personnel pour chaque collaborateur d'itzu",
      results: ["Adopté par 100 % des collaborateurs", "Plusieurs heures gagnées par personne chaque semaine"],
    },
    {
      slug: "n-allo",
      name: "N-allo (Engie)",
      sector: "Énergie et services",
      headline: "N-allo passe deux fois moins de temps sur les e-mails de support",
      results: ["50 % de temps en moins sur les e-mails de support", "Une équipe de plus de 70 personnes"],
    },
  ],
  nl: [
    {
      slug: "itzu",
      name: "itzu",
      sector: "Rekrutering en HR",
      headline: "Een persoonlijke AI-assistent voor elke medewerker van itzu",
      results: ["Gebruikt door 100% van de medewerkers", "Meerdere uren bespaard per medewerker per week"],
    },
    {
      slug: "n-allo",
      name: "N-allo (Engie)",
      sector: "Energie en nutsbedrijven",
      headline: "N-allo besteedt half zoveel tijd aan supportmails",
      results: ["50% minder tijd voor supportmails", "Een team van meer dan 70 medewerkers"],
    },
  ],
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(copy[locale].seo, {
    path: hubPath("case-studies", locale),
    hreflang: "hub",
    fallbackTitle: "AI Case Studies | Wonka AI",
    locale,
  });
}

export default async function CasClientsPage({ params }: PageProps) {
  const { locale } = await params;
  const { data } = await sanityFetch({ query: CASE_STUDIES_QUERY, params: { language: locale } });
  const cases = (data ?? []) as CaseStudy[];
  const l = copy[locale];

  return (
    <main className="bg-background">
      <section className="border-b border-dashed border-border">
        <div className="mx-auto max-w-[1200px] px-6 pb-14 pt-32 md:pt-36">
          <p className="type-eyebrow text-text/40">{l.eyebrow}</p>
          <h1 className="mt-4 type-h2 max-w-4xl">{l.title}</h1>
          <p className="mt-5 max-w-3xl type-body leading-relaxed text-text/60">{l.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="mb-14 rounded-lg border border-border bg-mid-gray p-6">
          <h2 className="type-h5 mb-5">{l.proof}</h2>
          <p className="mb-6 max-w-3xl type-paragraph-m leading-relaxed text-text/60">{l.explainer}</p>
          <div className="grid gap-3 md:grid-cols-4">
            {l.metrics.map((metric) => (
              <div key={metric} className="rounded-md border border-border bg-background p-4">
                <span className="mb-4 block size-2 rounded-full bg-text" aria-hidden />
                <p className="type-paragraph-m-bold">{metric}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-14 grid gap-6 rounded-lg border border-border p-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="type-h5">{l.evaluationTitle}</h2>
            <p className="mt-4 type-paragraph-m leading-relaxed text-text/65">{l.evaluationBody}</p>
            <p className="mt-4 type-paragraph-m leading-relaxed text-text/65">{l.adoptionBody}</p>
          </div>
          <div className="grid gap-3">
            {l.evaluationPoints.map((point) => (
              <p key={point} className="rounded-md border border-border bg-mid-gray p-4 type-paragraph-m-bold">{point}</p>
            ))}
          </div>
        </div>

        {!cases.length ? (
          <>
            <h2 className="type-h5 mb-6">{l.all}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {fallbackCases[locale].map((item) => (
                <a
                  key={item.slug}
                  href={itemPath("case-studies", "en", item.slug)}
                  className="group flex min-h-72 flex-col rounded-lg border border-border p-6 transition-colors hover:border-accent"
                >
                  <span className="type-eyebrow text-text/40">{item.sector}</span>
                  <h3 className="mt-4 type-h5 group-hover:text-accent">{item.name}</h3>
                  <p className="mt-3 type-body text-text/65">{item.headline}</p>
                  <ul className="mt-auto flex flex-col gap-2 pt-6">
                    {item.results.map((result) => (
                      <li key={result} className="type-paragraph-s text-accent">{result}</li>
                    ))}
                  </ul>
                </a>
              ))}
            </div>
            <HubPopularLinks title={l.popular} links={getHubPopularLinks(locale)} />
          </>
        ) : (
          <>
            <h2 className="type-h5 mb-6">{l.all}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {cases.map((caseStudy) => (
                <a
                  key={caseStudy._id}
                  href={itemPath("case-studies", locale, caseStudy.slug.current)}
                  className="group flex min-h-72 flex-col rounded-lg border border-border p-6 transition-colors hover:border-accent"
                >
                  <span className="type-eyebrow text-text/40">{caseStudy.sector}</span>
                  <h3 className="mt-4 type-h5 group-hover:text-accent">{caseStudy.clientName}</h3>
                  <p className="mt-3 type-body text-text/65">{caseStudy.headline}</p>
                  {caseStudy.results?.length ? (
                    <ul className="mt-auto flex flex-col gap-2 pt-6">
                      {caseStudy.results.slice(0, 3).map((result) => (
                        <li key={result} className="type-paragraph-s text-accent">{result}</li>
                      ))}
                    </ul>
                  ) : null}
                </a>
              ))}
            </div>
            <HubPopularLinks title={l.popular} links={getHubPopularLinks(locale)} />
          </>
        )}
      </section>
    </main>
  );
}
