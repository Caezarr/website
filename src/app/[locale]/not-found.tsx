import { getLocale } from "next-intl/server";
import { PageLayout } from "@/components/layout/page-layout";
import { NotFoundSection } from "@/components/not-found-section";
import type { Locale } from "@/i18n/config";

export default async function LocalizedNotFound() {
  const locale = (await getLocale()) as Locale;

  return (
    <PageLayout locale={locale}>
      <NotFoundSection locale={locale} />
    </PageLayout>
  );
}
