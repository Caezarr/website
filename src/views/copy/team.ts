import type { Locale } from "@/i18n/config";

export interface TeamMember {
  name: string;
  role?: string;
  /** Path under /public; members without one render a brand-landscape monogram. */
  photo?: string;
  /** LinkedIn profile handle, the part after linkedin.com/in/. */
  linkedin?: string;
  /** Reserved grid slot; copy from {@link TeamPageCopy.placeholderCard}. */
  isPlaceholder?: boolean;
}

/** Public team grid: leadership with portraits on file (+ placeholders). */
export const TEAM: TeamMember[] = [
  {
    name: "Cédric Gilissen",
    role: "Co-founder & CEO",
    linkedin: "cedricgilissen",
    photo: "/images/team/cedric-gilissen.jpg",
  },
  {
    name: "Antoine Percy",
    role: "Co-founder & CTO",
    linkedin: "antoine-percy-889419180",
    photo: "/images/team/antoine-percy.jpg",
  },
  {
    name: "Florian De Boeck",
    role: "CPO",
    linkedin: "florian-de-boeck",
    photo: "/images/team/florian-de-boeck.jpg",
  },
  {
    name: "Nathan De Witte",
    role: "Head of Sales",
    linkedin: "nathan-de-witte-82566b1b5",
    photo: "/images/team/nathan-de-witte.jpg",
  },
  {
    name: "Corentin Peyresblanques",
    role: "CISO",
    linkedin: "cpeyresblanques",
    photo: "/images/team/corentin-peyresblanques.jpg",
  },
  { name: "", isPlaceholder: true },
];

export interface TeamPageCopy {
  seo: { title: string; description: string };
  eyebrow: string;
  title: string;
  body: string;
  countLabel: string;
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  linkedinLabel: (name: string) => string;
  placeholderCard: { title: string; body: string };
}

export const TEAM_PAGE_COPY: Record<Locale, TeamPageCopy> = {
  en: {
    seo: {
      title: "Team",
      description:
        "The AI consultants, engineers and product people behind WonkaChat.",
    },
    eyebrow: "The team",
    title: "The people who put AI to work in your company.",
    body: "Consultants, engineers and product people based in Belgium and France.",
    countLabel: "people",
    ctaTitle: "Talk to one of them about your use case.",
    ctaBody:
      "A first conversation is enough to find the agent that will save your teams the most time.",
    cta: "Talk to a consultant",
    linkedinLabel: (name) => `${name} on LinkedIn`,
    placeholderCard: {
      title: "30+ more",
      body: "Marketing team is busy taking their pictures.",
    },
  },
  fr: {
    seo: {
      title: "Équipe",
      description:
        "Les consultants IA, ingénieurs et product builders derrière WonkaChat.",
    },
    eyebrow: "L'équipe",
    title: "Les personnes qui mettent l'IA au travail dans votre entreprise.",
    body: "Consultants, ingénieurs et product builders basés en Belgique et en France.",
    countLabel: "personnes",
    ctaTitle: "Parlez de votre cas d'usage à l'un d'entre eux.",
    ctaBody:
      "Une première conversation suffit pour trouver l'agent qui fera gagner le plus de temps à vos équipes.",
    cta: "Parler à un consultant",
    linkedinLabel: (name) => `${name} sur LinkedIn`,
    placeholderCard: {
      title: "30+ de plus",
      body: "L'équipe marketing est occupée à prendre leurs photos.",
    },
  },
  nl: {
    seo: {
      title: "Team",
      description:
        "De AI-consultants, engineers en productmensen achter WonkaChat.",
    },
    eyebrow: "Het team",
    title: "De mensen die AI aan het werk zetten in uw bedrijf.",
    body: "Consultants, engineers en productmensen in België en Frankrijk.",
    countLabel: "mensen",
    ctaTitle: "Bespreek uw use case met een van hen.",
    ctaBody:
      "Eén eerste gesprek volstaat om de agent te vinden die uw teams de meeste tijd bespaart.",
    cta: "Spreek een consultant",
    linkedinLabel: (name) => `${name} op LinkedIn`,
    placeholderCard: {
      title: "30+ meer",
      body: "Het marketingteam is druk met hun foto's te nemen.",
    },
  },
};
