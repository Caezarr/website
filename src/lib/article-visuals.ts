import type { Locale } from "@/i18n/config";
import type { ArticleImage } from "@/lib/article-topics";

/**
 * Own visuals of each blog article: a cover, a looping clip (with its poster)
 * and a share image. Clips and share images exist in every language.
 *
 * Files: /images/blog/<id>.webp, /videos/blog/<locale>/<id>.{mp4,jpg},
 * /images/blog/share/<locale>/<id>.jpg. They are rendered from the Remotion
 * library (compositions/BlogClips). An article without an entry here falls
 * back to the visuals of its topic (article-topics.ts).
 */
type L10n = Record<Locale, string>;

interface ArticleVisualConfig {
  /** One slug per language. */
  slugs: L10n;
  title: L10n;
  body: L10n;
}

export interface ArticleClip {
  src: string;
  poster: string;
  title: string;
  body: string;
}

export interface ArticleVisuals {
  cover: ArticleImage;
  clip: ArticleClip;
  shareImage: string;
}

const L = (en: string, fr: string, nl: string): L10n => ({ en, fr, nl });

export const ARTICLE_VISUALS: Record<string, ArticleVisualConfig> = {
  agentic: {
    slugs: L("agentic-ai-for-enterprise", "ia-agentique-entreprise", "agentische-ai-enterprise"),
    title: L("From the question to the follow-ups", "De la question aux relances", "Van vraag tot opvolging"),
    body: L(
      "The agent finds the quotes with no reply and drafts the follow-ups. Your team approves before anything is sent.",
      "L'agent retrouve les devis sans réponse et rédige les relances. Votre équipe valide avant l'envoi.",
      "De agent vindt de offertes zonder antwoord en stelt de opvolgmails op. Uw team keurt goed voor er iets vertrekt.",
    ),
  },
  "odoo-agent": {
    slugs: L("odoo-ai-agent", "odoo-agent-ia", "nl-odoo-ai-agent"),
    title: L("Low stock, purchase requests ready", "Stock bas, demandes de prix prêtes", "Lage voorraad, prijsaanvragen klaar"),
    body: L(
      "The agent reads your stock in Odoo and prepares the requests for quotation, one per supplier. Your team approves them.",
      "L'agent lit votre stock dans Odoo et prépare les demandes de prix, une par fournisseur. Votre équipe les valide.",
      "De agent leest uw voorraad in Odoo en bereidt de prijsaanvragen voor, één per leverancier. Uw team keurt ze goed.",
    ),
  },
  "odoo-chatbot": {
    slugs: L("odoo-chatbot", "fr-odoo-chatbot", "nl-odoo-chatbot"),
    title: L("One question, the whole order", "Une question, toute la commande", "Eén vraag, de hele order"),
    body: L(
      "Order, delivery and invoice in one answer, read from Odoo with the permissions of the connected account.",
      "Commande, livraison et facture dans une seule réponse, lue dans Odoo avec les droits du compte connecté.",
      "Order, levering en factuur in één antwoord, gelezen in Odoo met de rechten van het gekoppelde account.",
    ),
  },
  "vs-dust": {
    slugs: L("wonka-vs-dust", "fr-wonka-vs-dust", "nl-wonka-vs-dust"),
    title: L("Overdue invoices, reminders ready", "Factures en retard, relances prêtes", "Achterstallige facturen, herinneringen klaar"),
    body: L(
      "Wonka finds the overdue invoices in Odoo and drafts the reminders in Outlook. Your team approves them.",
      "Wonka trouve les factures en retard dans Odoo et rédige les relances dans Outlook. Votre équipe les valide.",
      "Wonka vindt de achterstallige facturen in Odoo en stelt de herinneringen op in Outlook. Uw team keurt ze goed.",
    ),
  },
  "vs-langdock": {
    slugs: L("wonka-vs-langdock", "fr-wonka-vs-langdock", "nl-wonka-vs-langdock"),
    title: L("Wonka in four answers", "Wonka en quatre réponses", "Wonka in vier antwoorden"),
    body: L(
      "Odoo, approval, choice of model and hosting: what your teams will want to know first.",
      "Odoo, validation, choix du modèle et hébergement : ce que vos équipes voudront savoir en premier.",
      "Odoo, goedkeuring, modelkeuze en hosting: wat uw teams eerst willen weten.",
    ),
  },
  "dust-alternatives": {
    slugs: L("dust-alternatives", "alternatives-dust-tt", "dust-tt-alternatieven"),
    title: L("Keep the assistants you already have", "Gardez les assistants que vous avez déjà", "Behoud de assistenten die u al hebt"),
    body: L(
      "Copy their instructions into Wonka, connect your tools and share them with the right team.",
      "Copiez leurs instructions dans Wonka, connectez vos outils et partagez-les avec la bonne équipe.",
      "Kopieer hun instructies naar Wonka, koppel uw tools en deel ze met het juiste team.",
    ),
  },
  "langdock-alternatives": {
    slugs: L("langdock-alternatives", "alternatives-langdock", "langdock-alternatieven"),
    title: L("The right model for each task", "Le bon modèle pour chaque tâche", "Het juiste model voor elke taak"),
    body: L(
      "Your teams choose the model that fits the work. If one is unavailable, another takes over.",
      "Vos équipes choisissent le modèle adapté au travail. Si l'un est indisponible, un autre prend le relais.",
      "Uw teams kiezen het model dat bij het werk past. Is er een niet beschikbaar, dan neemt een ander over.",
    ),
  },
  "glean-alternatives": {
    slugs: L("glean-alternatives", "alternatives-glean", "glean-alternatieven"),
    title: L("One question, every source checked", "Une question, chaque source vérifiée", "Eén vraag, elke bron nagekeken"),
    body: L(
      "Wonka reads emails, deals, calls and contracts, then writes the brief with the next steps.",
      "Wonka lit les e-mails, les affaires, les appels et les contrats, puis rédige le brief avec les prochaines étapes.",
      "Wonka leest e-mails, deals, gesprekken en contracten en schrijft dan de briefing met de volgende stappen.",
    ),
  },
  "notebooklm-alternatives": {
    slugs: L("notebooklm-alternatives", "alternatives-notebooklm", "notebooklm-alternatieven"),
    title: L("Answers with their sources", "Des réponses avec leurs sources", "Antwoorden met hun bronnen"),
    body: L(
      "Wonka reads your documents in SharePoint and your emails, and shows where each answer comes from.",
      "Wonka lit vos documents dans SharePoint et vos e-mails, et indique d'où vient chaque réponse.",
      "Wonka leest uw documenten in SharePoint en uw e-mails, en toont waar elk antwoord vandaan komt.",
    ),
  },
  copilot: {
    slugs: L("why-microsoft-copilot-is-not-enough", "fr-microsoft-copilot-insuffisant", "nl-microsoft-copilot-niet-genoeg"),
    title: L("Odoo, Outlook and HubSpot in one answer", "Odoo, Outlook et HubSpot dans une réponse", "Odoo, Outlook en HubSpot in één antwoord"),
    body: L(
      "Ask for a customer summary: Wonka brings together orders, invoices, emails and deals.",
      "Demandez le résumé d'un client : Wonka réunit commandes, factures, e-mails et affaires.",
      "Vraag een samenvatting van een klant: Wonka brengt orders, facturen, e-mails en deals samen.",
    ),
  },
  roi: {
    slugs: L("how-to-calculate-roi-enterprise-ai", "fr-roi-ia-entreprise", "nl-roi-enterprise-ai"),
    title: L("Start with real usage", "Partez de l'usage réel", "Start van het echte gebruik"),
    body: L(
      "See which teams, agents and models are used, then compare that usage with your budget.",
      "Voyez quelles équipes, quels agents et quels modèles sont utilisés, puis comparez cet usage à votre budget.",
      "Zie welke teams, agents en modellen gebruikt worden en vergelijk dat gebruik met uw budget.",
    ),
  },
  "choose-model": {
    slugs: L("how-to-choose-enterprise-ai-model", "fr-choisir-modele-ia", "nl-ai-model-kiezen"),
    title: L("Compare on your own tasks", "Comparez sur vos propres tâches", "Vergelijk op uw eigen taken"),
    body: L(
      "Ask two models the same question in WonkaChat and keep the answer that suits your team.",
      "Posez la même question à deux modèles dans WonkaChat et gardez la réponse qui convient à votre équipe.",
      "Stel twee modellen dezelfde vraag in WonkaChat en behoud het antwoord dat bij uw team past.",
    ),
  },
  award: {
    slugs: L("wonka-ai-belgium-startup-awards-2026", "wonka-ai-belgium-startup-awards-2026", "wonka-ai-belgium-startup-awards-2026"),
    title: L("Wonka AI is the #1 AI start-up of the year", "Wonka AI est la start-up IA n°1 de l'année", "Wonka AI is de #1 AI-start-up van het jaar"),
    body: L("Belgium Startup Awards 2026", "Belgium Startup Awards 2026", "Belgium Startup Awards 2026"),
  },
};

/** The article's own visuals, or null when it has none yet. */
export function visualsForArticle(slug: string, locale: Locale): ArticleVisuals | null {
  const entry = Object.entries(ARTICLE_VISUALS).find(([, v]) => v.slugs[locale] === slug);
  if (!entry) return null;
  const [id, { title, body }] = entry;
  return {
    cover: { src: `/images/blog/${id}.webp`, width: 1920, height: 1080 },
    clip: {
      src: `/videos/blog/${locale}/${id}.mp4`,
      poster: `/videos/blog/${locale}/${id}.jpg`,
      title: title[locale],
      body: body[locale],
    },
    shareImage: `/images/blog/share/${locale}/${id}.jpg`,
  };
}
