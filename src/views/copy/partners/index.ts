import type { Locale } from "@/i18n/config";
import { PARTNERS_COPY_EN } from "@/views/copy/partners/en";
import { PARTNERS_COPY_FR } from "@/views/copy/partners/fr";
import { PARTNERS_COPY_NL } from "@/views/copy/partners/nl";

export type PartnersCopy = typeof PARTNERS_COPY_EN;

const BY_LOCALE: Record<Locale, PartnersCopy> = {
  en: PARTNERS_COPY_EN,
  fr: PARTNERS_COPY_FR,
  nl: PARTNERS_COPY_NL,
};

type LegacyPartnersFields = {
  partnerNight?: PartnersCopy["partnerEvent"];
  partnerNightModal?: PartnersCopy["partnerEventModal"];
};

/** Always expose `partnerEvent*` (legacy `partnerNight*` + EN fallback). */
function normalizePartnersCopy(
  raw: PartnersCopy & LegacyPartnersFields,
): PartnersCopy {
  const fallback = PARTNERS_COPY_EN;
  return {
    ...raw,
    partnerEvent:
      raw.partnerEvent ?? raw.partnerNight ?? fallback.partnerEvent,
    partnerEventModal:
      raw.partnerEventModal ??
      raw.partnerNightModal ??
      fallback.partnerEventModal,
  };
}

export function getPartnersCopy(locale: Locale): PartnersCopy {
  return normalizePartnersCopy(BY_LOCALE[locale]);
}

export const PARTNER_EVENT_FORM_URL =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=tGoxC5TIu0qHSju9xicnP-YH6sqoFalFry_jngs4Pe1UMzQzQk1YRkczUFZDRUtZSTA3NkowVzdLSC4u";

export const PARTNER_MEETING_URL =
  "https://bookings.cloud.microsoft/book/WonkaAIPartnerProgram@meetwonka.com/s/24N-TUHNxEeerq1aehvMkg2?ismsaljsauthenabled";

/** @deprecated Use getPartnersCopy(locale) */
export const PARTNERS_COPY = PARTNERS_COPY_EN;