"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { radius } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n/use-t";
import { useCookieConsent } from "./cookie-consent-provider";

export function CookieBanner() {
  const { acceptEssentialOnly, acceptAll, openPreferences } =
    useCookieConsent();
  const t = useT();

  return (
    <motion.div
      initial={{ y: 48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 48, opacity: 0, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
      className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-lg md:inset-x-auto md:bottom-8 md:left-1/2 md:w-full md:-translate-x-1/2"
      role="dialog"
      aria-label={t("cookies.banner.label")}
    >
      <div
        className={cn(
          radius.sm,
          "border border-border bg-background p-4 shadow-[0_16px_48px_rgba(0,0,0,0.14),_0_2px_8px_rgba(0,0,0,0.06)]",
        )}
      >
        <p className="type-paragraph-s text-text">
          {t("cookies.banner.text")}{" "}
          <Link
            href="/cookies"
            className="font-medium text-text underline underline-offset-4 hover:opacity-70"
          >
            {t("cookies.banner.policyLink")}
          </Link>
          .
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={acceptEssentialOnly}
            className={cn(
              radius.sm,
              "type-paragraph-m-bold w-full bg-text px-3 py-2.5 text-background transition-opacity hover:opacity-90",
            )}
          >
            {t("cookies.banner.essentialOnly")}
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className={cn(
              radius.sm,
              "type-paragraph-m-bold w-full bg-text px-3 py-2.5 text-background transition-opacity hover:opacity-90",
            )}
          >
            {t("cookies.banner.acceptAll")}
          </button>
        </div>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={openPreferences}
            className="type-paragraph-s text-text/50 underline underline-offset-4 transition-colors hover:text-text/70"
          >
            {t("cookies.banner.managePreferences")}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
