import type { Locale } from "@/i18n/config";
import { HREFLANG } from "@/lib/hreflang";
import { PLANS, type Billing } from "@/lib/pricing.config";
import { formatEuro } from "@/lib/pricing-format";

/**
 * Copy for the hand-written competitor pages (/vs/dust, /vs/langdock), EN and FR.
 * Competitor facts come from their public pages, read on 28 December 2026:
 * dust.tt/pricing, dust.tt/integrations, dust.tt/home/security, trust.dust.com,
 * langdock.com/pricing, langdock.com/integrations, langdock.com/security.
 * Update `checkedOn` whenever they are checked again.
 */

export const VS_SLUGS = ["dust", "langdock"] as const;
export const VS_LOCALES = ["en", "fr"] as const;
export type VsSlug = (typeof VS_SLUGS)[number];
export type VsLocale = (typeof VS_LOCALES)[number];

export interface VsPageCopy {
  competitor: string;
  seo: { title: string; description: string };
  hero: { title: string; subtitle: string };
  problem: { heading: string; paragraphs: string[] };
  fit: { heading: string; bullets: string[] };
  security: { heading: string; wonka: string; competitor: string };
  table: { headers: [string, string, string]; rows: [string, string, string][] };
  faqs: { q: string; a: string }[];
}

export function vsPath(slug: VsSlug, locale: VsLocale): string {
  return `${locale === "fr" ? "/fr" : ""}/vs/${slug}`;
}

export function vsLanguages(siteUrl: string, slug: VsSlug): Record<string, string> {
  return {
    [HREFLANG.en]: `${siteUrl}${vsPath(slug, "en")}`,
    [HREFLANG.fr]: `${siteUrl}${vsPath(slug, "fr")}`,
    "x-default": `${siteUrl}${vsPath(slug, "en")}`,
  };
}

function wonkaPrice(billing: Billing, locale: VsLocale) {
  const band = PLANS.chat.standardBands[0];
  const price = formatEuro(band[billing], locale);
  return locale === "fr"
    ? `AI Essentials : ${price} pour les ${band.to} premières licences, puis dégressif`
    : `AI Essentials: ${price} for the first ${band.to} seats, then lower`;
}

const wonkaSecurity = {
  en: "Wonka is ISO 27001 certified and GDPR and NIS 2 compliant. SOC 2 Type II is in progress. The platform is hosted in Azure West Europe (Microsoft Ireland).",
  fr: "Wonka est certifié ISO 27001 et conforme au RGPD et à NIS 2. La certification SOC 2 Type II est en cours. La plateforme est hébergée dans Azure West Europe (Microsoft Irlande).",
} as const;

const odooFaq = {
  en: {
    q: "Does Wonka connect to Odoo?",
    a: "Yes, natively. Agents read your Odoo records and prepare actions such as creating a quote or updating a delivery. Your team approves them before anything is written.",
  },
  fr: {
    q: "Wonka se connecte-t-il à Odoo ?",
    a: "Oui, nativement. Les agents lisent vos données Odoo et préparent des actions, comme créer un devis ou mettre à jour une livraison. Votre équipe les valide avant toute écriture.",
  },
} as const;

const hostingFaq = {
  en: {
    q: "Where is our data hosted?",
    a: "The platform is hosted in Azure West Europe (Microsoft Ireland). Most AI models are hosted in the EU too. The few that are not are labelled “Global” on our pricing page.",
  },
  fr: {
    q: "Où nos données sont-elles hébergées ?",
    a: "La plateforme est hébergée dans Azure West Europe (Microsoft Irlande). La plupart des modèles d'IA sont eux aussi hébergés dans l'UE. Les quelques modèles qui ne le sont pas portent la mention « Mondial » sur notre page de tarifs.",
  },
} as const;

export const VS_COPY: Record<VsSlug, Record<VsLocale, VsPageCopy>> = {
  dust: {
    en: {
      competitor: "Dust",
      seo: {
        title: "Dust alternative for Odoo and SharePoint teams | Wonka",
        description:
          "Compare Wonka and Dust on Odoo, SharePoint, EU hosting, certifications and price per seat. Facts checked on public pages in December 2026.",
      },
      hero: {
        title: "The Dust alternative for companies that run on Odoo",
        subtitle:
          "Wonka agents work in Odoo and SharePoint, and your team approves what they do. Hosted in Europe.",
      },
      problem: {
        heading: "Choosing between Dust and Wonka?",
        paragraphs: [
          "Both give your teams AI agents in a shared, governed workspace instead of scattered personal accounts.",
          "The difference is where the agents work. If your quotes, orders and deliveries live in Odoo, that is where Wonka starts.",
        ],
      },
      fit: {
        heading: "Why teams on Odoo and SharePoint choose Wonka",
        bullets: [
          "Odoo is connected natively: agents read your records and prepare the next action.",
          "Your team approves before anything is written in Odoo.",
          "SharePoint is connected through Microsoft Graph, with your own credentials.",
        ],
      },
      security: {
        heading: "Security and compliance",
        wonka: wonkaSecurity.en,
        competitor:
          "Dust is SOC 2 Type II certified and GDPR compliant, and lets you choose EU or US hosting. Its public trust center does not mention ISO 27001.",
      },
      table: {
        headers: ["Criteria", "Dust", "Wonka"],
        rows: [
          ["Odoo", "Not in the public integration list. Custom MCP possible", "Native"],
          ["SharePoint", "Yes", "Yes"],
          ["Hosting", "EU or US, your choice", "Azure West Europe"],
          ["ISO 27001", "Not mentioned publicly", "Certified"],
          ["SOC 2 Type II", "Certified", "In progress"],
          ["Price per seat / month, billed annually", "Pro €24, Max €120", wonkaPrice("annual", "en")],
          ["Price per seat / month, billed monthly", "Pro €30, Max €150", wonkaPrice("monthly", "en")],
        ],
      },
      faqs: [
        odooFaq.en,
        hostingFaq.en,
        {
          q: "When is Dust the better choice?",
          a: "If you need a completed SOC 2 Type II report today, or US hosting, Dust offers both. If Odoo is at the centre of your work, or you need ISO 27001, look at Wonka.",
        },
      ],
    },
    fr: {
      competitor: "Dust",
      seo: {
        title: "Alternative à Dust pour Odoo et SharePoint | Wonka",
        description:
          "Comparez Wonka et Dust : Odoo, SharePoint, hébergement européen, certifications et prix par licence. Informations vérifiées en décembre 2026.",
      },
      hero: {
        title: "L'alternative à Dust pour les entreprises qui travaillent sur Odoo",
        subtitle:
          "Les agents Wonka travaillent dans Odoo et SharePoint, et votre équipe valide leurs actions. Hébergement en Europe.",
      },
      problem: {
        heading: "Vous hésitez entre Dust et Wonka ?",
        paragraphs: [
          "Les deux donnent à vos équipes des agents IA dans un espace commun et encadré, à la place de comptes personnels dispersés.",
          "La différence tient à l'endroit où les agents travaillent. Si vos devis, vos commandes et vos livraisons sont dans Odoo, c'est là que Wonka commence.",
        ],
      },
      fit: {
        heading: "Pourquoi choisir Wonka avec Odoo et SharePoint",
        bullets: [
          "Odoo est connecté nativement : les agents lisent vos données et préparent l'action suivante.",
          "Votre équipe valide avant toute écriture dans Odoo.",
          "SharePoint est connecté via Microsoft Graph, avec vos propres identifiants.",
        ],
      },
      security: {
        heading: "Sécurité et conformité",
        wonka: wonkaSecurity.fr,
        competitor:
          "Dust est certifié SOC 2 Type II, conforme au RGPD et propose un hébergement dans l'UE ou aux États-Unis. Son centre de confiance public ne mentionne pas ISO 27001.",
      },
      table: {
        headers: ["Critère", "Dust", "Wonka"],
        rows: [
          ["Odoo", "Absent de la liste publique d'intégrations. MCP sur mesure possible", "Natif"],
          ["SharePoint", "Oui", "Oui"],
          ["Hébergement", "UE ou États-Unis, au choix", "Azure West Europe"],
          ["ISO 27001", "Non mentionné publiquement", "Certifié"],
          ["SOC 2 Type II", "Certifié", "En cours"],
          ["Prix par licence et par mois, facturation annuelle", "Pro 24 €, Max 120 €", wonkaPrice("annual", "fr")],
          ["Prix par licence et par mois, facturation mensuelle", "Pro 30 €, Max 150 €", wonkaPrice("monthly", "fr")],
        ],
      },
      faqs: [
        odooFaq.fr,
        hostingFaq.fr,
        {
          q: "Dans quel cas Dust est-il un meilleur choix ?",
          a: "Si vous avez besoin dès aujourd'hui d'un rapport SOC 2 Type II finalisé, ou d'un hébergement aux États-Unis, Dust propose les deux. Si Odoo est au centre de votre activité, ou si vous exigez ISO 27001, regardez Wonka.",
        },
      ],
    },
  },
  langdock: {
    en: {
      competitor: "Langdock",
      seo: {
        title: "Langdock alternative with native Odoo agents | Wonka",
        description:
          "Compare Wonka and Langdock on Odoo, EU hosting, certifications, deployment and price per seat. Facts checked on public pages in December 2026.",
      },
      hero: {
        title: "The Langdock alternative with agents that work in Odoo",
        subtitle:
          "Agents prepare the work in your ERP and your team approves it. Hosted in Europe.",
      },
      problem: {
        heading: "Choosing between Langdock and Wonka?",
        paragraphs: [
          "Both offer leading AI models in one workspace, hosted in the EU and ISO 27001 certified.",
          "The difference is Odoo. Wonka connects to it natively, so agents can prepare quotes, orders and deliveries where your team already works.",
        ],
      },
      fit: {
        heading: "Why teams on Odoo and SharePoint choose Wonka",
        bullets: [
          "Odoo is connected natively: agents read your records and prepare the next action.",
          "Your team approves before anything is written in Odoo.",
          "SharePoint is connected through Microsoft Graph, with your own credentials.",
        ],
      },
      security: {
        heading: "Security and compliance",
        wonka: wonkaSecurity.en,
        competitor:
          "Langdock is ISO 27001 and SOC 2 Type II certified, GDPR aligned, and hosted on Microsoft Azure in the EU.",
      },
      table: {
        headers: ["Criteria", "Langdock", "Wonka"],
        rows: [
          ["Odoo", "Not in the public integration list. Custom integration or MCP possible", "Native"],
          ["Hosting", "Microsoft Azure, EU", "Azure West Europe"],
          ["ISO 27001", "Certified", "Certified"],
          ["SOC 2 Type II", "Certified", "In progress"],
          ["Your own cloud or on-premise", "From 5,000 seats", "Enterprise plan, for 1,000+ seats"],
          ["Price per seat / month, billed annually", "Core: €23.20 for the first 50 seats, then lower", wonkaPrice("annual", "en")],
          ["Price per seat / month, billed monthly", "Core: €29.00", wonkaPrice("monthly", "en")],
        ],
      },
      faqs: [
        odooFaq.en,
        hostingFaq.en,
        {
          q: "When is Langdock the better choice?",
          a: "If you need a completed SOC 2 Type II report today and do not use Odoo, Langdock is a solid option. If your daily work runs through Odoo, look at Wonka.",
        },
      ],
    },
    fr: {
      competitor: "Langdock",
      seo: {
        title: "Alternative à Langdock avec agents Odoo natifs | Wonka",
        description:
          "Comparez Wonka et Langdock : Odoo, hébergement européen, certifications, déploiement et prix par licence. Informations vérifiées en décembre 2026.",
      },
      hero: {
        title: "L'alternative à Langdock avec des agents qui travaillent dans Odoo",
        subtitle:
          "Les agents préparent le travail dans votre ERP et votre équipe valide. Hébergement en Europe.",
      },
      problem: {
        heading: "Vous hésitez entre Langdock et Wonka ?",
        paragraphs: [
          "Les deux proposent les meilleurs modèles d'IA dans un seul espace, hébergé dans l'UE et certifié ISO 27001.",
          "La différence, c'est Odoo. Wonka s'y connecte nativement : les agents préparent devis, commandes et livraisons là où votre équipe travaille déjà.",
        ],
      },
      fit: {
        heading: "Pourquoi choisir Wonka avec Odoo et SharePoint",
        bullets: [
          "Odoo est connecté nativement : les agents lisent vos données et préparent l'action suivante.",
          "Votre équipe valide avant toute écriture dans Odoo.",
          "SharePoint est connecté via Microsoft Graph, avec vos propres identifiants.",
        ],
      },
      security: {
        heading: "Sécurité et conformité",
        wonka: wonkaSecurity.fr,
        competitor:
          "Langdock est certifié ISO 27001 et SOC 2 Type II, conforme au RGPD et hébergé sur Microsoft Azure dans l'UE.",
      },
      table: {
        headers: ["Critère", "Langdock", "Wonka"],
        rows: [
          ["Odoo", "Absent de la liste publique d'intégrations. Intégration sur mesure ou MCP possible", "Natif"],
          ["Hébergement", "Microsoft Azure, UE", "Azure West Europe"],
          ["ISO 27001", "Certifié", "Certifié"],
          ["SOC 2 Type II", "Certifié", "En cours"],
          ["Votre propre cloud ou vos serveurs", "À partir de 5 000 licences", "Offre Enterprise, dès 1 000 licences"],
          ["Prix par licence et par mois, facturation annuelle", "Core : 23,20 € pour les 50 premières licences, puis dégressif", wonkaPrice("annual", "fr")],
          ["Prix par licence et par mois, facturation mensuelle", "Core : 29,00 €", wonkaPrice("monthly", "fr")],
        ],
      },
      faqs: [
        odooFaq.fr,
        hostingFaq.fr,
        {
          q: "Dans quel cas Langdock est-il un meilleur choix ?",
          a: "Si vous avez besoin dès aujourd'hui d'un rapport SOC 2 Type II finalisé et que vous n'utilisez pas Odoo, Langdock est une option solide. Si votre quotidien passe par Odoo, regardez Wonka.",
        },
      ],
    },
  },
};

/** Labels shared by both pages. */
export const VS_UI = {
  en: {
    cta: "Talk to our team",
    colon: ": ",
    table: "Side by side",
    checked: "Competitor information comes from their public pages, checked on 28 December 2026. Prices exclude VAT.",
    proof: "Results from our customers",
    proofs: [
      { title: "itzu", text: "100% of employees have their own WonkaChat assistant, which saves them several hours a week.", href: "/case-studies/itzu" },
      { title: "N-allo (Engie)", text: "50% less time spent on support emails, for a team of more than 70 people.", href: "/case-studies/n-allo" },
    ],
    proofLink: "Read the case study",
    faq: "Frequently asked questions",
    links: "Go further",
    securityBanner: "Your data stays yours.",
    finalHeading: "See Wonka on your own use case",
    finalBody: "Tell us which tools you use and where your team loses time. We will show you what an agent can do there.",
  },
  fr: {
    cta: "Faire le diagnostic",
    colon: " : ",
    table: "Comparatif point par point",
    checked: "Les informations sur les concurrents viennent de leurs pages publiques, consultées le 28 décembre 2026. Prix hors TVA.",
    proof: "Des résultats obtenus chez nos clients",
    proofs: [
      { title: "itzu", text: "100 % des collaborateurs ont leur propre assistant WonkaChat, qui leur fait gagner plusieurs heures par semaine.", href: "/case-studies/itzu" },
      { title: "N-allo (Engie)", text: "50 % de temps en moins sur les e-mails de support, pour une équipe de plus de 70 personnes.", href: "/case-studies/n-allo" },
    ],
    proofLink: "Lire le cas client (en anglais)",
    faq: "Questions fréquentes",
    links: "Pour aller plus loin",
    securityBanner: "Vos données restent les vôtres.",
    finalHeading: "Trois agents pour votre entreprise",
    finalBody: "Répondez à cinq questions sur vos outils et vos priorités. Vous voyez le résultat avant de parler à quelqu'un.",
  },
} as const;

/** Cards for the comparisons hub. There is no Dutch version of these pages. */
export function getVsCards(locale: Locale) {
  if (locale === "nl") return [];
  return VS_SLUGS.map((slug) => {
    const copy = VS_COPY[slug][locale];
    return {
      href: vsPath(slug, locale),
      competitor: copy.competitor,
      title: copy.hero.title,
      excerpt: copy.seo.description,
    };
  });
}
