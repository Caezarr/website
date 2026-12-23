/**
 * Seed the Belgium Startup Awards 2026 blog posts (EN/FR/NL).
 * Usage: bun run ./scripts/seed-award-blog.ts
 */

import { createClient } from "next-sanity";
import { createReadStream, readFileSync } from "fs";
import { resolve } from "path";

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

let _k = 0;
const k = () => `award${++_k}`;

const p = (text: string) => ({
  _type: "block",
  _key: k(),
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: k(), text, marks: [] }],
});

const h2 = (text: string) => ({
  _type: "block",
  _key: k(),
  style: "h2",
  markDefs: [],
  children: [{ _type: "span", _key: k(), text, marks: [] }],
});

const pWithLinks = (
  parts: Array<string | { text: string; href: string }>,
) => {
  const markDefs: Array<{ _type: "link"; _key: string; href: string }> = [];
  const children = parts.map((part) => {
    if (typeof part === "string") {
      return { _type: "span", _key: k(), text: part, marks: [] as string[] };
    }
    const key = k();
    markDefs.push({ _type: "link", _key: key, href: part.href });
    return { _type: "span", _key: k(), text: part.text, marks: [key] };
  });
  return { _type: "block", _key: k(), style: "normal", markDefs, children };
};

const faq = (question: string, answer: string) => ({
  _type: "faqItem",
  _key: k(),
  question,
  answer,
});

const SLUG = "wonka-ai-belgium-startup-awards-2026";
const TVL =
  "https://www.tvl.be/nieuws/hasseltse-ai-startup-wonka-uitgeroepen-tot-beste-van-belgie-181192";
const AWARDS = "https://www.startupawards.be/belgium-startup-awards-winners-2026";

const posts = {
  en: {
    title: "Wonka AI is the #1 AI start-up of the year",
    excerpt:
      "At the Belgium Startup Awards 2026, Wonka AI won gold in the AI category.",
    alt: "The Wonka AI team celebrating with the Belgium Startup Awards trophy",
    body: [
      p("In June 2026, Wonka AI won gold in the AI category of the Belgium Startup Awards. A jury of more than 30 experts from the Belgian start-up scene and more than 14,000 public votes named us the most promising AI start-up in Belgium, and we are proud of that, especially for the team that works on it every day."),
      p("We see the award as recognition for a choice we made early on. Many companies start with AI through a pilot or an experiment, and too often it stays there, while the people it was meant for keep working the way they always did. We want AI to become part of their normal working day, so we build agents that help write a document, answer an email or update a system, with the same care people expect from a colleague."),
      p("A lot has happened over the past year. Our team grew to 30 people, we work with companies such as Stellantis and ITZU, and we recently announced our return to the Corda Campus, where we aim to grow to 100 people within five years."),
      p("The award gives us confidence that we are on the right track, and we want to thank the jury, everyone who voted and the clients who put their trust in us. We will keep working on what earned us this prize: AI that people are glad to use in their daily work."),
      pWithLinks([
        "Read more on ",
        { text: "TVL", href: TVL },
        " and on the ",
        { text: "Belgium Startup Awards", href: AWARDS },
        " website.",
      ]),
    ],
    faq: [],
    seoTitle: "Wonka AI wins #1 AI start-up of the year | Belgium Startup Awards 2026",
    seoDescription:
      "Wonka AI won gold in the AI category of the Belgium Startup Awards 2026, after a jury of 30+ experts and more than 14,000 public votes.",
  },
  fr: {
    title: "Wonka AI est la start-up IA n°1 de l'année",
    excerpt:
      "Aux Belgium Startup Awards 2026, Wonka AI a remporté l'or dans la catégorie IA.",
    alt: "L'équipe Wonka AI fêtant le trophée des Belgium Startup Awards",
    body: [
      p("En juin 2026, Wonka AI a remporté l'or dans la catégorie IA des Belgium Startup Awards. Un jury de plus de 30 experts de l'écosystème belge et plus de 14 000 votes du public nous ont désignés comme la start-up IA la plus prometteuse de Belgique, et nous en sommes fiers, surtout pour l'équipe qui y travaille chaque jour."),
      p("Nous voyons ce prix comme la reconnaissance d'un choix fait très tôt. Beaucoup d'entreprises commencent avec l'IA par un pilote ou une expérience, et trop souvent cela s'arrête là, tandis que les personnes à qui elle était destinée continuent de travailler comme avant. Nous voulons que l'IA fasse partie de leur journée de travail normale, c'est pourquoi nous construisons des agents qui aident à rédiger un document, répondre à un e-mail ou mettre à jour un système, avec le même soin que l'on attend d'un collègue."),
      p("Beaucoup de choses se sont passées au cours de l'année écoulée. Notre équipe est passée à 30 personnes, nous travaillons avec des entreprises comme Stellantis et ITZU, et nous avons récemment annoncé notre retour sur le campus Corda, où nous visons 100 collaborateurs d'ici cinq ans."),
      p("Ce prix nous donne confiance que nous sommes sur la bonne voie, et nous voulons remercier le jury, toutes les personnes qui ont voté et les clients qui nous font confiance. Nous continuerons à travailler sur ce qui nous a valu ce prix : une IA que les gens sont heureux d'utiliser dans leur travail quotidien."),
      pWithLinks([
        "Pour en savoir plus, rendez-vous sur ",
        { text: "TVL", href: TVL },
        " et sur le site des ",
        { text: "Belgium Startup Awards", href: AWARDS },
        ".",
      ]),
    ],
    faq: [],
    seoTitle: "Wonka AI élue start-up IA n°1 de l'année | Belgium Startup Awards 2026",
    seoDescription:
      "Wonka AI a remporté l'or dans la catégorie IA des Belgium Startup Awards 2026, après un jury de plus de 30 experts et plus de 14 000 votes du public.",
  },
  nl: {
    title: "Wonka AI is de #1 AI-start-up van het jaar",
    excerpt:
      "Op de Belgium Startup Awards 2026 won Wonka AI goud in de AI-categorie.",
    alt: "Het Wonka AI-team viert met de trofee van de Belgium Startup Awards",
    body: [
      p("In juni 2026 won Wonka AI goud in de AI-categorie van de Belgium Startup Awards. Een jury van meer dan 30 experten uit het Belgische start-uplandschap en meer dan 14.000 publieksstemmen riepen ons uit tot de meest beloftevolle AI-start-up van België, en daar zijn we trots op, vooral voor het team dat er elke dag aan werkt."),
      p("We zien de prijs als erkenning voor een keuze die we vroeg gemaakt hebben. Veel bedrijven starten met AI via een proefproject of een experiment, en te vaak blijft het daarbij, terwijl de mensen voor wie het bedoeld was blijven werken zoals ze altijd deden. Wij willen dat AI deel wordt van hun gewone werkdag, daarom bouwen we agents die helpen een document te schrijven, een e-mail te beantwoorden of een systeem bij te werken, met dezelfde zorg die mensen van een collega verwachten."),
      p("Het voorbije jaar is er veel gebeurd. Ons team groeide naar 30 medewerkers, we werken met bedrijven zoals Stellantis en ITZU, en we kondigden recent onze terugkeer naar de Corda Campus aan, waar we binnen vijf jaar willen doorgroeien naar 100 medewerkers."),
      p("De prijs geeft ons het vertrouwen dat we op de goede weg zijn, en we willen de jury bedanken, iedereen die gestemd heeft en de klanten die hun vertrouwen in ons stellen. We blijven werken aan wat ons deze prijs opleverde: AI die mensen graag gebruiken in hun dagelijkse werk."),
      pWithLinks([
        "Meer lezen kan op ",
        { text: "TVL", href: TVL },
        " en op de website van de ",
        { text: "Belgium Startup Awards", href: AWARDS },
        ".",
      ]),
    ],
    faq: [],
    seoTitle: "Wonka AI wint #1 AI-start-up van het jaar | Belgium Startup Awards 2026",
    seoDescription:
      "Wonka AI won goud in de AI-categorie van de Belgium Startup Awards 2026, na een jury van meer dan 30 experten en meer dan 14.000 publieksstemmen.",
  },
} as const;

async function seed() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    throw new Error("SANITY_API_WRITE_TOKEN is not set");
  }

  const imagePath = resolve(process.cwd(), "public/images/awards/bsa-2026-winners.png");
  const asset = await client.assets.upload("image", createReadStream(imagePath), {
    filename: "bsa-2026-winners.png",
  });

  for (const language of ["en", "fr", "nl"] as const) {
    const post = posts[language];
    const id = `blogPost-${SLUG}-${language}`;
    await client.createOrReplace({
      _id: id,
      _type: "blogPost",
      language,
      title: post.title,
      slug: { _type: "slug", current: SLUG },
      publishedAt: "2026-06-03T15:00:00.000Z",
      excerpt: post.excerpt,
      category: "product-updates",
      tags: ["belgium-startup-awards", "wonka", "hasselt"],
      coverImage: {
        _type: "imageWithAlt",
        alt: post.alt,
        asset: { _type: "reference", _ref: asset._id },
      },
      body: post.body,
      faq: post.faq,
      seo: {
        _type: "seo",
        metaTitle: post.seoTitle,
        metaDescription: post.seoDescription,
      },
    });
    console.log(`✅ ${id}`);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
