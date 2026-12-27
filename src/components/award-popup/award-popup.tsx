"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCookieConsent } from "@/components/cookie-consent/cookie-consent-provider";
import { ButtonLink } from "@/components/ui/button";
import { stripLocale } from "@/i18n/routes";
import { useT, useUiLocale } from "@/i18n/use-t";
import { AWARD_BLOG_SLUG } from "@/lib/award";
import { itemPath } from "@/lib/locale-path";
import { radius } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "wonka:award-popup-dismissed";

function CrownIcon() {
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5" fill="none" aria-hidden>
      <path
        d="M2 14 L3 3 L8 9 L12 2 L16 9 L21 3 L22 14 Z"
        stroke="#e8c477"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AwardPopup() {
  const t = useT();
  const locale = useUiLocale();
  const pathname = usePathname();
  const { isCookieOverlayOpen } = useCookieConsent();
  const [visible, setVisible] = useState(false);
  const [fadedIn, setFadedIn] = useState(false);
  const isHome = stripLocale(pathname) === "/";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when leaving the homepage
    setVisible(false);
    setFadedIn(false);
    if (!isHome) return;
    if (isCookieOverlayOpen) return;
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return;

    const showTimer = window.setTimeout(() => setVisible(true), 3000);
    return () => window.clearTimeout(showTimer);
  }, [isCookieOverlayOpen, isHome, pathname]);

  useEffect(() => {
    if (!visible) return;
    const frame = window.requestAnimationFrame(() => setFadedIn(true));
    return () => window.cancelAnimationFrame(frame);
  }, [visible]);

  function dismiss() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setFadedIn(false);
    setVisible(false);
  }

  if (!visible || !isHome) return null;

  const articleHref = itemPath("blog", locale, AWARD_BLOG_SLUG);

  return (
    <aside
      className={cn(
        radius.sm,
        "fixed right-4 bottom-4 z-[80] w-[min(19.5rem,calc(100vw-2rem))] overflow-hidden border border-[#c9962c]/75 bg-black text-white shadow-[0_18px_48px_rgba(0,0,0,0.35)] transition-opacity duration-500",
        fadedIn ? "opacity-100" : "opacity-0",
      )}
      aria-label={t("award.label")}
    >
      <button
        type="button"
        onClick={dismiss}
        className={cn(
          radius.full,
          "absolute top-2.5 right-2.5 z-10 flex size-8 cursor-pointer items-center justify-center bg-black/55 text-white/80 hover:text-white",
        )}
        aria-label={t("award.close")}
      >
        ×
      </button>
      <div className="relative aspect-[5/4] bg-black">
        <Image
          src="/images/awards/bsa-2026-winners.png"
          alt={t("award.imageAlt")}
          fill
          sizes="360px"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <CrownIcon />
          <span className="h-4 w-px bg-gradient-to-b from-transparent via-[#d7a23c]/80 to-transparent" />
          <p className="type-eyebrow text-[#e8c477]">{t("award.label")}</p>
        </div>
        <p className="type-paragraph-m-bold text-white">{t("award.title")}</p>
        <ButtonLink
          href={articleHref}
          variant="secondary"
          className="w-fit"
          onClick={() => sessionStorage.setItem(STORAGE_KEY, "1")}
        >
          {t("award.readArticle")}
        </ButtonLink>
      </div>
    </aside>
  );
}
