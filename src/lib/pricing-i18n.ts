import type { Locale } from "@/i18n/config";
import { INTL_LOCALE } from "@/i18n/ui";
import {
  CONNECTORS_HREF,
  MODELS,
  PLANS,
  POWER_SEAT_USAGE_MULTIPLIER,
  PRICING_COPY,
  PRICING_FAQ,
  PRICING_MODELS_SECTION_ID,
  START_AI_HREF,
  VOLUME_BAND_LABELS,
  type PlanId,
  type PricingFaqItem,
  type PricingPlan,
} from "@/lib/pricing.config";

/**
 * French and Dutch copy for /pricing. Prices, seat bands and models stay in
 * pricing.config.ts, which is also the source of the English copy: when an
 * English text changes there, update its FR and NL version here.
 */

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly unknown[]
      ? readonly string[]
      : { readonly [K in keyof T]: Widen<T[K]> };

export type PricingCopy = Widen<typeof PRICING_COPY>;
type PlanCopy = Pick<
  PricingPlan,
  "tagline" | "badge" | "featuresIntro" | "features" | "ctaLabel"
>;
type TranslatedLocale = Exclude<Locale, "en">;

const SALES_CTA = { fr: "Parler à l'équipe", nl: "Praat met ons team" } as const;

const COPY: Record<TranslatedLocale, PricingCopy> = {
  fr: {
    seo: {
      title: "Tarifs par utilisateur | Wonka",
      description:
        "Des tarifs clairs par utilisateur. Choisissez AI Essentials ou AI Workspace pour votre équipe, avec des modèles d'IA hébergés dans l'UE inclus.",
      productName: "Wonka Workspace",
    },
    hero: { heading: "Des tarifs qui suivent la taille de votre équipe." },
    controls: {
      seats: "Licences",
      billing: "Facturation",
      monthly: "Mensuelle",
      annual: "Annuelle",
      save: "-20 %",
      models: "Modèles d'IA",
      included: "Inclus",
      notIncluded: "Non inclus",
      includedTooltip:
        "Le prix comprend l'accès à tous les modèles d'IA que nous hébergeons, dans la limite d'un usage raisonnable.",
      notIncludedTooltip:
        "Les modèles d'IA ne sont pas compris. Vous utilisez vos propres clés, sans limite d'usage.",
      viewBreakdown: "Voir le détail des tarifs",
    },
    trial: {
      title: "Voyez Wonka sur un cas concret",
      body: "Réservez un échange avec notre équipe. Nous vous montrons Wonka sur un cas de votre entreprise et vous aidons à choisir la bonne offre.",
      cta: SALES_CTA.fr,
    },
    card: {
      standardSeat: "Licence Standard",
      powerSeat: `Licence Power (usage x${POWER_SEAT_USAGE_MULTIPLIER})`,
      perUser: "Par utilisateur / mois (hors TVA)",
      perUserAverage: "Moyenne par utilisateur / mois (hors TVA)",
      powerIncludedOnly: "Disponible uniquement avec les modèles d'IA inclus.",
      or: "ou",
      modelsNotIncludedNote:
        "Vous utilisez vos propres clés et payez directement les fournisseurs, sans limite d'usage de notre côté.",
      totalFor: (seats, total) =>
        `${total} par mois pour ${seats.toLocaleString(INTL_LOCALE.fr)} licences Standard`,
    },
    enterprise: {
      title: "Enterprise",
      price: "Sur mesure",
      priceNote: "À partir de 1 000 licences",
      body: "Pour les organisations qui ont besoin de leur propre déploiement.",
      featuresIntro: "Tout ce que comprend AI Workspace, plus :",
      items: [
        "Cloud géré, votre propre cloud ou vos serveurs",
        "Un déploiement conçu autour de vos exigences de sécurité",
        "Vos propres clés API pour les modèles",
        "Des tarifs dégressifs",
        "Un responsable de compte dédié qui vous accompagne pendant le déploiement",
      ],
      cta: SALES_CTA.fr,
    },
    breakdown: {
      title: "Détail des tarifs",
      body: "Chaque prix ne s'applique qu'aux licences de sa tranche. Vous voyez exactement ce que paie votre équipe.",
      close: "Fermer",
      closeAriaLabel: "Fermer le détail des tarifs",
      planAriaLabel: "Offre",
      billingSummary: (billing) =>
        `Licences Standard, facturation ${billing.toLowerCase()}`,
      seatsColumn: "Licences",
      priceColumn: "Prix (par licence Standard)",
      subtotalColumn: "Sous-total",
      models: "Modèles d'IA",
      billing: "Facturation",
      total: "Total par mois (hors TVA)",
    },
    social: { ariaLabel: "Logos de nos clients" },
    models: {
      title: "Le bon modèle pour chaque tâche",
      body: "Chaque licence Standard comprend les meilleurs modèles d'IA, hébergés dans l'UE pour la plupart. Votre équipe choisit celui qui convient, sans payer pour une puissance inutile.",
      autoTitle: "Auto",
      autoBody:
        "Vous ne savez pas quel modèle choisir ? Auto envoie chaque message au plus adapté, selon le coût, la vitesse et la qualité.",
      eu: "Hébergé dans l'UE",
      global: "Mondial",
      showAll: "Voir tous les modèles",
      hideAll: "Afficher moins de modèles",
    },
    faq: { title: "Questions fréquentes" },
    closing: {
      title: "Vous hésitez entre deux offres ?",
      body: "Notre équipe vous montre Wonka sur un cas concret.",
      primaryCta: SALES_CTA.fr,
    },
  },
  nl: {
    seo: {
      title: "Prijzen per gebruiker | Wonka",
      description:
        "Duidelijke prijzen per gebruiker. Kies AI Essentials of AI Workspace voor uw team, inclusief AI-modellen die in de EU gehost worden.",
      productName: "Wonka Workspace",
    },
    hero: { heading: "Prijzen die meegroeien met uw team." },
    controls: {
      seats: "Licenties",
      billing: "Facturatie",
      monthly: "Maandelijks",
      annual: "Jaarlijks",
      save: "-20%",
      models: "AI-modellen",
      included: "Inbegrepen",
      notIncluded: "Niet inbegrepen",
      includedTooltip:
        "De prijs omvat toegang tot alle AI-modellen die wij hosten, binnen redelijk gebruik.",
      notIncludedTooltip:
        "AI-modellen zijn niet inbegrepen. U gebruikt uw eigen sleutels, zonder gebruikslimiet.",
      viewBreakdown: "Bekijk de prijsopbouw",
    },
    trial: {
      title: "Bekijk Wonka op een concrete case",
      body: "Boek een gesprek met ons team. We tonen u Wonka op een case uit uw bedrijf en helpen u de juiste formule te kiezen.",
      cta: SALES_CTA.nl,
    },
    card: {
      standardSeat: "Standard-licentie",
      powerSeat: `Power-licentie (${POWER_SEAT_USAGE_MULTIPLIER}x gebruik)`,
      perUser: "Per gebruiker / maand (excl. btw)",
      perUserAverage: "Gemiddeld per gebruiker / maand (excl. btw)",
      powerIncludedOnly: "Alleen beschikbaar als AI-modellen inbegrepen zijn.",
      or: "of",
      modelsNotIncludedNote:
        "U gebruikt uw eigen sleutels en betaalt de aanbieders rechtstreeks, zonder gebruikslimiet van onze kant.",
      totalFor: (seats, total) =>
        `${total} per maand voor ${seats.toLocaleString(INTL_LOCALE.nl)} Standard-licenties`,
    },
    enterprise: {
      title: "Enterprise",
      price: "Op maat",
      priceNote: "Vanaf 1.000 licenties",
      body: "Voor organisaties die een eigen omgeving nodig hebben.",
      featuresIntro: "Alles van AI Workspace, plus:",
      items: [
        "Beheerde cloud, uw eigen cloud of on-premise",
        "Een uitrol op maat van uw beveiligingseisen",
        "Uw eigen API-sleutels voor de modellen",
        "Volumeprijzen",
        "Een vaste accountmanager die u tijdens de uitrol begeleidt",
      ],
      cta: SALES_CTA.nl,
    },
    breakdown: {
      title: "Prijsopbouw",
      body: "Elke prijs geldt alleen voor de licenties binnen die schijf. Zo ziet u precies wat uw team betaalt.",
      close: "Sluiten",
      closeAriaLabel: "Prijsopbouw sluiten",
      planAriaLabel: "Formule",
      billingSummary: (billing) =>
        `Standard-licenties, ${billing.toLowerCase()} gefactureerd`,
      seatsColumn: "Licenties",
      priceColumn: "Prijs (per Standard-licentie)",
      subtotalColumn: "Subtotaal",
      models: "AI-modellen",
      billing: "Facturatie",
      total: "Totaal per maand (excl. btw)",
    },
    social: { ariaLabel: "Logo's van onze klanten" },
    models: {
      title: "Het juiste model voor elke taak",
      body: "Elke Standard-licentie omvat de beste AI-modellen, waarvan de meeste in de EU gehost worden. Uw team kiest het model dat past, zonder te betalen voor overbodige kracht.",
      autoTitle: "Auto",
      autoBody:
        "Weet u niet welk model u moet kiezen? Auto stuurt elk bericht naar het meest geschikte model, op basis van kosten, snelheid en kwaliteit.",
      eu: "In de EU gehost",
      global: "Wereldwijd",
      showAll: "Bekijk alle modellen",
      hideAll: "Toon minder modellen",
    },
    faq: { title: "Veelgestelde vragen" },
    closing: {
      title: "Twijfelt u tussen twee formules?",
      body: "Ons team toont u Wonka op een concrete case.",
      primaryCta: SALES_CTA.nl,
    },
  },
};

const modelsAnchor = `#${PRICING_MODELS_SECTION_ID}`;

const PLAN_COPY: Record<TranslatedLocale, Record<PlanId, PlanCopy>> = {
  fr: {
    chat: {
      tagline: "Les meilleurs modèles d'IA dans un seul chat, pour toute l'entreprise.",
      features: [
        { text: "Des réponses tirées de vos fichiers et des connaissances de l'entreprise" },
        { text: "Des agents pour les tâches récurrentes, à partager entre collègues" },
        {
          text: "Connecteurs : Odoo, SharePoint, Outlook, Salesforce et",
          link: { label: "d'autres", href: CONNECTORS_HREF },
        },
        { text: "Connexion unique avec Microsoft Entra ID" },
        { text: "Workflows : 1 000 exécutions par mois" },
        {
          text: "Apps : créez des tableaux de bord et des outils internes, et partagez chaque app avec 5 personnes au maximum",
        },
        {
          text: "Modèles hébergés dans l'UE",
          textHref: modelsAnchor,
          byokText: "Utilisez vos propres clés API et payez directement les fournisseurs",
        },
      ],
      ctaLabel: SALES_CTA.fr,
    },
    workspace: {
      tagline: "AI Essentials, avec tous les contrôles pour un déploiement à toute l'organisation.",
      badge: "Recommandé",
      featuresIntro: "Tout ce que comprend AI Essentials, plus :",
      features: [
        { text: "Évaluez et auditez les agents utilisés par vos équipes" },
        {
          text: "Réglez les niveaux d'accès aux connecteurs, aux agents et aux boîtes mail partagées",
        },
        { text: "Statistiques d'usage par équipe et par agent" },
        {
          text: "Partage d'apps illimité : avec une personne, une équipe ou toute l'entreprise",
        },
        { text: "10 fois plus de workflows : 10 000 exécutions par mois" },
        { text: "Support premium" },
      ],
      ctaLabel: SALES_CTA.fr,
    },
  },
  nl: {
    chat: {
      tagline: "De beste AI-modellen in één chat, voor iedereen in uw bedrijf.",
      features: [
        { text: "Antwoorden uit uw eigen bestanden en bedrijfskennis" },
        { text: "Agents voor terugkerende taken, te delen met collega's" },
        {
          text: "Connectoren: Odoo, SharePoint, Outlook, Salesforce en",
          link: { label: "meer", href: CONNECTORS_HREF },
        },
        { text: "Single sign-on met Microsoft Entra ID" },
        { text: "Workflows: 1.000 uitvoeringen per maand" },
        {
          text: "Apps: bouw dashboards en interne tools, en deel elke app met maximaal 5 personen",
        },
        {
          text: "Modellen gehost in de EU",
          textHref: modelsAnchor,
          byokText: "Gebruik uw eigen API-sleutels en betaal de aanbieders rechtstreeks",
        },
      ],
      ctaLabel: SALES_CTA.nl,
    },
    workspace: {
      tagline: "AI Essentials, met alle controle voor een uitrol in de hele organisatie.",
      badge: "Aanbevolen",
      featuresIntro: "Alles van AI Essentials, plus:",
      features: [
        { text: "Evalueer en controleer de agents waarop uw teams vertrouwen" },
        {
          text: "Stel toegangsniveaus in voor connectoren, agents en gedeelde mailboxen",
        },
        { text: "Gebruiksinzichten per team en per agent" },
        {
          text: "Onbeperkt apps delen: met één persoon, een team of het hele bedrijf",
        },
        { text: "10 keer meer workflows: 10.000 uitvoeringen per maand" },
        { text: "Premium support" },
      ],
      ctaLabel: SALES_CTA.nl,
    },
  },
};

const BAND_LABELS: Record<TranslatedLocale, readonly string[]> = {
  fr: ["Les 50 premières", "Les 200 suivantes", "Les 300 suivantes", "Au-delà de 550"],
  nl: ["Voor de eerste 50", "Voor de volgende 200", "Voor de volgende 300", "Vanaf 551"],
};

/** Keyed by the English `bestFor` in pricing.config.ts. */
const BEST_FOR: Record<TranslatedLocale, Record<string, string>> = {
  fr: {
    "Everyday work": "Le travail quotidien",
    "Advanced reasoning": "Le raisonnement avancé",
    "Complex, demanding tasks": "Les tâches complexes et exigeantes",
    "Writing and analysis": "La rédaction et l'analyse",
    "Fast and efficient": "Rapide et efficace",
    "Fast answers": "Les réponses rapides",
    "Light, quick tasks": "Les tâches simples et rapides",
    "European model": "Modèle européen",
    "Long, complex tasks": "Les tâches longues et complexes",
    "Coding and reasoning": "Le code et le raisonnement",
  },
  nl: {
    "Everyday work": "Dagelijks werk",
    "Advanced reasoning": "Geavanceerd redeneren",
    "Complex, demanding tasks": "Complexe, veeleisende taken",
    "Writing and analysis": "Schrijven en analyseren",
    "Fast and efficient": "Snel en efficiënt",
    "Fast answers": "Snelle antwoorden",
    "Light, quick tasks": "Lichte, snelle taken",
    "European model": "Europees model",
    "Long, complex tasks": "Lange, complexe taken",
    "Coding and reasoning": "Code en redeneren",
  },
};

/** Prose price without needless decimals: "29 €", "23,20 €", "€ 29", "€ 23,20". */
function proseEuro(amount: number, locale: TranslatedLocale) {
  const value = amount.toLocaleString(INTL_LOCALE[locale], {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return locale === "fr" ? `${value} €` : `€ ${value}`;
}

const chat = PLANS.chat.standardBands[0];
const workspace = PLANS.workspace.standardBands[0];

const FAQ: Record<TranslatedLocale, PricingFaqItem[]> = {
  fr: [
    {
      question: "Combien coûte Wonka ?",
      answer: `AI Essentials coûte ${proseEuro(chat.monthly, "fr")} par utilisateur et par mois, et AI Workspace ${proseEuro(workspace.monthly, "fr")}. Avec la facturation annuelle, comptez ${proseEuro(chat.annual, "fr")} et ${proseEuro(workspace.annual, "fr")}. Ces prix valent pour les ${chat.to} premières licences Standard, hors TVA et modèles d'IA inclus. Le prix par licence baisse quand votre équipe grandit.`,
    },
    {
      question: "Peut-on essayer Wonka avant d'acheter ?",
      answer:
        "Oui. Réservez un échange avec notre équipe : nous vous montrons Wonka sur un cas concret de votre entreprise avant tout engagement.",
    },
    {
      question: "Quelle est la différence entre AI Essentials et AI Workspace ?",
      answer:
        "AI Essentials donne à toute l'entreprise un accès sécurisé au chat IA, aux agents et à vos connaissances internes. AI Workspace ajoute la gouvernance, les journaux d'audit et les contrôles d'administration, pour garder la main quand l'usage de l'IA s'étend.",
    },
    {
      question: "Les modèles d'IA sont-ils compris dans le prix ?",
      answer:
        "Oui. Une licence Standard comprend tous les modèles d'IA que nous hébergeons, dans l'UE pour la plupart, dans la limite d'un usage raisonnable et sans facture à l'usage.",
    },
    {
      question: "Qu'est-ce qu'une licence Power, et peut-on mélanger les licences ?",
      answer:
        "Une licence Power donne à un utilisateur cinq fois plus d'usage qu'une licence Standard. Elle convient à ceux qui travaillent avec l'IA toute la journée. Vous pouvez attribuer des licences Power à certains et des licences Standard aux autres.",
    },
    {
      question: "Peut-on utiliser ses propres clés API ?",
      answer:
        "Oui. Quand les modèles d'IA ne sont pas compris dans votre licence, vous connectez vos propres clés et payez directement les fournisseurs, sans limite d'usage de notre côté.",
    },
    {
      question: "Comment fonctionnent les remises de volume ?",
      answer:
        "Le prix de la licence Standard baisse par tranches quand votre équipe grandit, et chaque prix ne s'applique qu'aux licences de sa tranche. Le détail des tarifs affiche le total exact pour votre équipe.",
    },
    {
      question: "Quels modèles d'IA peut-on utiliser ?",
      answer: `Vous avez le choix entre ${MODELS.length} modèles d'OpenAI, Anthropic, Google, Mistral et d'autres. Vous pouvez aussi laisser Auto choisir le meilleur pour chaque message.`,
    },
    {
      question: "Où nos données sont-elles stockées ?",
      answer:
        "Vos données et la plupart des modèles d'IA sont hébergés dans l'UE, et nous travaillons en pleine conformité avec le RGPD.",
    },
    {
      question: "Nous accompagnez-vous pendant le déploiement ?",
      answer:
        "Oui. En plus de la plateforme, nous aidons les entreprises à définir leur stratégie IA et à la déployer avec Start AI, pour que votre équipe utilise vraiment ce que vous payez.",
      link: { label: "Start AI", href: START_AI_HREF },
    },
  ],
  nl: [
    {
      question: "Hoeveel kost Wonka?",
      answer: `AI Essentials kost ${proseEuro(chat.monthly, "nl")} per gebruiker per maand en AI Workspace ${proseEuro(workspace.monthly, "nl")}. Met jaarlijkse facturatie is dat ${proseEuro(chat.annual, "nl")} en ${proseEuro(workspace.annual, "nl")}. Deze prijzen gelden voor de eerste ${chat.to} Standard-licenties, exclusief btw en inclusief AI-modellen. De prijs per licentie daalt naarmate uw team groeit.`,
    },
    {
      question: "Kunnen we Wonka proberen voor we kopen?",
      answer:
        "Ja. Boek een gesprek met ons team. We tonen u Wonka op een concrete case uit uw bedrijf voor u iets vastlegt.",
    },
    {
      question: "Wat is het verschil tussen AI Essentials en AI Workspace?",
      answer:
        "AI Essentials geeft iedereen in uw bedrijf veilige toegang tot AI-chat, agents en uw bedrijfskennis. AI Workspace voegt governance, auditlogs en beheerfuncties toe, zodat u de controle houdt wanneer het AI-gebruik groeit.",
    },
    {
      question: "Zijn de AI-modellen in de prijs inbegrepen?",
      answer:
        "Ja. Een Standard-licentie omvat alle AI-modellen die wij hosten, de meeste in de EU, binnen redelijk gebruik en zonder facturen op basis van verbruik.",
    },
    {
      question: "Wat is een Power-licentie, en kunnen we licenties combineren?",
      answer:
        "Een Power-licentie geeft één gebruiker vijf keer meer gebruik dan een Standard-licentie. Ze past bij mensen die de hele dag met AI werken. U kunt sommige gebruikers een Power-licentie geven en de anderen een Standard-licentie.",
    },
    {
      question: "Kunnen we onze eigen API-sleutels gebruiken?",
      answer:
        "Ja. Als AI-modellen niet in uw licentie inbegrepen zijn, koppelt u uw eigen sleutels en betaalt u de aanbieders rechtstreeks, zonder gebruikslimiet van onze kant.",
    },
    {
      question: "Hoe werken de volumekortingen?",
      answer:
        "De prijs per Standard-licentie daalt in schijven naarmate uw team groeit, en elke prijs geldt alleen voor de licenties binnen die schijf. De prijsopbouw toont het exacte totaal voor uw team.",
    },
    {
      question: "Welke AI-modellen kunnen we gebruiken?",
      answer: `U kiest uit ${MODELS.length} modellen van OpenAI, Anthropic, Google, Mistral en anderen, of u laat Auto voor elk bericht het beste model kiezen.`,
    },
    {
      question: "Waar worden onze gegevens opgeslagen?",
      answer:
        "Uw gegevens en de meeste AI-modellen worden in de EU gehost, en we werken volledig volgens de GDPR.",
    },
    {
      question: "Helpt u bij de uitrol?",
      answer:
        "Ja. Naast het platform helpen we bedrijven met hun AI-strategie en de uitrol via Start AI, zodat uw team echt gebruikt waarvoor u betaalt.",
      link: { label: "Start AI", href: START_AI_HREF },
    },
  ],
};

export function getPricingCopy(locale: Locale): PricingCopy {
  return locale === "en" ? PRICING_COPY : COPY[locale];
}

/** Plan with localized copy; prices always come from pricing.config.ts. */
export function getPlan(planId: PlanId, locale: Locale): PricingPlan {
  const plan = PLANS[planId];
  return locale === "en" ? plan : { ...plan, ...PLAN_COPY[locale][planId] };
}

export function getPricingFaq(locale: Locale): PricingFaqItem[] {
  return locale === "en" ? PRICING_FAQ : FAQ[locale];
}

export function volumeBandLabel(bandIndex: number, locale: Locale): string {
  const labels = locale === "en" ? VOLUME_BAND_LABELS : BAND_LABELS[locale];
  return labels[bandIndex] ?? String(bandIndex + 1);
}

export function modelBestFor(bestFor: string, locale: Locale): string {
  return locale === "en" ? bestFor : (BEST_FOR[locale][bestFor] ?? bestFor);
}
