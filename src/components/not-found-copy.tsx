"use client";

import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getLocaleFromPathname, localizeHref } from "@/i18n/routes";
import { getT } from "@/i18n/ui";

/**
 * The 404 page is prerendered once, in English, for every unknown URL. The
 * visitor's language is only known in the browser, so it applies after hydration.
 */
function useVisitorLocale(): Locale {
  return useSyncExternalStore(
    () => () => {},
    () => getLocaleFromPathname(window.location.pathname),
    () => "en",
  );
}

export function NotFoundCopy() {
  const locale = useVisitorLocale();
  const t = getT(locale);

  return (
    <>
      <div lang={locale} className="flex max-w-xl flex-col items-center gap-4 -mt-4 md:-mt-8">
        <h1 className="type-h5">{t("common.notFound.title")}</h1>
        <p className="type-body text-text/80">{t("common.notFound.body")}</p>
      </div>

      <ButtonLink href={localizeHref("/", locale)} variant="primary" className="mt-2">
        {t("common.notFound.cta")}
      </ButtonLink>
    </>
  );
}
