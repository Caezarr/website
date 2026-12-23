import type { FaqItem } from "@/lib/types";

export const PARTNERS_COPY_FR = {
  seo: {
    title:
      "Programme Partenaires Wonka AI · Offrez une IA souveraine à vos clients | Wonka AI",
    description:
      "Devenez partenaire Wonka AI et proposez à vos clients un espace Wonka Workspace souverain et maîtrisé, conçu en Belgique, avec commission, formation et portail partenaire.",
  },
  hero: {
    title: "Devenez partenaire solutions.",
    subtitle:
      "Rejoignez le programme partenaires Wonka AI et apportez à vos clients un espace IA maîtrisé avec Wonka Workspace.",
    primaryCta: "Devenir partenaire",
  },
  whyPartner: {
    heading: "Pourquoi devenir partenaire Wonka AI ?",
    tourButton: "Voir la démo produit",
    rows: [
      {
        number: "01",
        title: "Une IA à laquelle vos clients font confiance avec leurs données",
        body: "Wonka Workspace est conçu en Belgique et hébergé en Europe, avec ISO 27001, RGPD et NIS 2, pour déployer l'IA dans les secteurs réglementés et les grandes entreprises sans repartir à chaque fois sur la question de localisation des données.",
      },
      {
        number: "02",
        title: "Des agents qui travaillent sur les systèmes de vos clients",
        body: "Avec notre connecteur Odoo et plus de 120 autres, vos équipes construisent des agents qui lisent et agissent sur l'ERP, le CRM et les documents du client, pour intégrer l'IA à vos projets plutôt que dans une simple fenêtre de chat.",
      },
      {
        number: "03",
        title: "Un nouveau revenu à côté de vos projets",
        body: "Vous touchez 15 à 25 % de commission sur chaque licence prise par vos clients, selon l'offre, et les Partenaires fondateurs ne paient jamais de redevance partenariat.",
      },
      {
        number: "04",
        title: "Tout ce qu'il faut pour le vendre",
        body: "Formation et certification en ligne, portail partenaire avec supports commerciaux et une place sur notre page partenaires.",
      },
    ],
  },
  whoCan: {
    heading: "Qui peut devenir partenaire ?",
    odoo: {
      title: "Intégrateurs Odoo",
      body: "Wonka Workspace s'appuie sur l'Odoo de votre client via notre connecteur Odoo : vos consultants peuvent construire des agents pour les devis, le suivi des achats ou les tableaux de bord commerciaux dès le premier projet, aux côtés de vos implémentations Odoo.",
    },
    it: {
      title: "Partenaires IT et ERP",
      body: "Vous ne travaillez pas avec Odoo ? Vous êtes tout aussi les bienvenus : Wonka Workspace compte plus de 120 connecteurs, de SharePoint, Teams et Outlook à Salesforce et d'autres ERP, pour proposer la même IA quelle que soit la stack du client.",
      linkLabel: "Voir tous les connecteurs",
      href: "/connectors",
      moreLabel: "et plus",
    },
    currentPartners: {
      heading: "Nos partenaires actuels",
      logos: [
        {
          name: "Accomodata",
          src: "/images/partners/accomodata.png",
          width: 200,
          height: 40,
          href: "https://www.accomodata.be/",
        },
        {
          name: "Odovia",
          src: "/images/partners/odovia.png",
          width: 220,
          height: 48,
          href: "https://www.odovia.com/fr",
        },
      ],
    },
  },
  whatYouGet: {
    heading: "Ce que vous obtenez en tant que partenaire.",
    cards: [
      {
        id: "training",
        title: "Formation et certification en ligne",
        body: "Maîtrisez la plateforme, la connexion à Odoo et aux autres systèmes, et notre méthode d'implémentation à votre rythme, puis faites certifier votre équipe avec un agent opérationnel.",
        variant: "large-visual" as const,
      },
      {
        id: "portal",
        title: "Accès au portail partenaire",
        body: "Formation, supports commerciaux et opportunités clients enregistrées, au même endroit.",
        variant: "small" as const,
      },
      {
        id: "commission",
        stat: "15 à 25 %",
        title: "Commission sur chaque client",
        body: "15 à 25 % de commission sur les licences de chaque client que vous apportez, selon l'offre choisie.",
        variant: "large-stat" as const,
      },
      {
        id: "listing",
        title: "Une place sur notre page partenaires",
        body: "Les partenaires certifiés figurent sur wonka-ai.com, où les entreprises cherchent un intégrateur.",
        variant: "small" as const,
      },
      {
        id: "services",
        stat: "100 %",
        title: "Des services que vous vendez, vous les gardez",
        body: "Implémentation, configuration et support sur Wonka Workspace restent entièrement les vôtres. Wonka AI ne gagne que sur les licences produit ; vous fixez et facturez votre prestation à vos clients selon votre tarif.",
        variant: "large-stat" as const,
        wide: true,
      },
    ],
  },
  founding: {
    heading: "Rejoignez-nous en Partenaire fondateur.",
    body: "Les 100 premiers partenaires entrent comme Partenaires fondateurs et ne paient jamais de redevance partenariat.",
    button: "Devenir partenaire",
  },
  howItWorks: {
    heading: "Comment ça se passe.",
    bookMeetingLabel: "Réserver un échange",
    steps: [
      {
        title: "Un premier appel",
        body: "Rendez-vous de 30 minutes pour faire connaissance et voir si nous sommes alignés.",
      },
      {
        title: "Signature",
        body: "Le contrat partenaire et les licences pour votre équipe.",
      },
      {
        title: "Certification",
        body: "Formation en ligne et courte démo de votre premier agent.",
      },
      {
        title: "Premier client",
        body: "Vous livrez votre premier projet Wonka Workspace, avec le portail partenaire et notre formation derrière vous.",
      },
      {
        title: "Référencement",
        body: "Votre entreprise sur la page partenaires Wonka AI.",
      },
    ],
  },
  faq: {
    heading: "Questions des partenaires.",
    items: [
      {
        question: "Qui peut devenir partenaire ?",
        answer:
          "Intégrateurs Odoo, partenaires IT, intégrateurs ERP et cabinets qui implémentent des logiciels pour leurs clients et veulent ajouter l'IA à leur offre.",
      },
      {
        question: "Combien coûte le partenariat ?",
        answer:
          "Les 100 premiers partenaires entrent comme Partenaires fondateurs et ne paient jamais de redevance partenariat. Votre équipe travaille dans Wonka Workspace avec au moins deux licences ; nous détaillons les conditions lors du premier appel.",
      },
      {
        question: "Comment fonctionne la commission ?",
        answer:
          "Vous touchez 15 à 25 % de commission sur les licences de chaque client que vous apportez, selon l'offre choisie. Les modalités complètes figurent dans le contrat partenaire que nous parcourons ensemble.",
      },
      {
        question: "Prenez-vous une commission sur les services que nous proposons ?",
        answer: "Non.",
      },
      {
        question: "Comment mon équipe se certifie-t-elle ?",
        answer:
          "Un consultant termine la formation en ligne puis nous montre un agent opérationnel lors d'un appel démo de 30 minutes, dans les 30 jours suivant la signature.",
      },
      {
        question: "Que contient le portail partenaire ?",
        answer:
          "Formation, certification, supports commerciaux et vue d'ensemble des opportunités clients que vous avez enregistrées, au même endroit. Nous l'ouvrons à nos Partenaires fondateurs en janvier.",
      },
      {
        question: "Comment évitez-vous que deux partenaires ciblent le même client ?",
        answer:
          "Vous enregistrez chaque opportunité client chez nous, pour que ce soit toujours clair qui accompagne quel client.",
      },
      {
        question: "Où sont hébergées les données clients ?",
        answer:
          "Wonka Workspace est conçu en Belgique et hébergé en Europe, par défaut dans Azure West Europe ; Wonka AI est certifié ISO 27001 et conforme RGPD et NIS 2.",
      },
      {
        question: "Je ne travaille pas avec Odoo. Puis-je quand même proposer Wonka Workspace ?",
        answer:
          "Oui. Wonka Workspace compte plus de 120 connecteurs, de SharePoint, Teams et Outlook à Salesforce et d'autres ERP, pour la même IA quelle que soit la stack du client.",
      },
      {
        question: "Par où commencer ?",
        answer:
          "Cliquez sur « Devenir partenaire » et réservez un appel de 30 minutes avec notre équipe. Nous découvrons votre entreprise et vos clients, présentons le programme et voyons si nous sommes faits pour travailler ensemble.",
      },
    ] satisfies FaqItem[],
  },
};