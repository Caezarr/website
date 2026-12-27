"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Surface } from "@/components/ui/surface";
import type { Locale } from "@/i18n/config";
import { INTL_LOCALE } from "@/i18n/ui";
import { radius } from "@/lib/design-tokens";
import { countryName, normalizeCountryCode } from "@/lib/visitor-country";
import { cn } from "@/lib/utils";
import type { HomeV2Copy } from "@/views/copy/home-v2";

const STORAGE_KEY = "wonka:visitor-country";

function CountryFlag({
  code,
  label,
  onMissing,
}: {
  code: string;
  label: string;
  onMissing: () => void;
}) {
  return (
    <Image
      src={`/flags/${code}.svg`}
      alt={label}
      width={18}
      height={12}
      unoptimized
      className={cn(
        radius.xs,
        "inline-block h-3 w-[1.125rem] shrink-0 object-cover shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]",
      )}
      onError={onMissing}
    />
  );
}

export function GeoAvailabilityPill({
  copy,
  locale,
}: {
  copy: HomeV2Copy["availability"];
  locale: Locale;
}) {
  const [country, setCountry] = useState<string | null>("BE");
  const [flagMissing, setFlagMissing] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const override = normalizeCountryCode(params.get("country"));
    if (override) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- URL override only exists in the browser
      setCountry(override);
      return;
    }

    const cached = normalizeCountryCode(sessionStorage.getItem(STORAGE_KEY));
    if (cached) setCountry(cached);

    const controller = new AbortController();
    fetch("/api/geo", { signal: controller.signal })
      .then((response) => response.json() as Promise<{ country: string | null }>)
      .then((data) => {
        const next = normalizeCountryCode(data.country);
        setCountry(next);
        if (next) sessionStorage.setItem(STORAGE_KEY, next);
        else sessionStorage.removeItem(STORAGE_KEY);
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- retry the flag for each new country
    setFlagMissing(false);
  }, [country]);

  const label = country ? countryName(country, INTL_LOCALE[locale]) : "";
  const before = country === "BE" ? copy.belgiumBefore : copy.countryBefore;
  const after = country === "BE" ? copy.belgiumAfter : copy.countryAfter;

  return (
    <Surface
      variant="pill"
      className="inline-flex items-center gap-1.5 border border-white/55 bg-white/55 px-3.5 py-1.5 text-black shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-md"
    >
      {country ? (
        <span className="type-paragraph-s inline-flex items-center gap-1.5 tracking-[0.01em]">
          {before}
          {flagMissing ? (
            label
          ) : (
            <CountryFlag
              code={country}
              label={label}
              onMissing={() => setFlagMissing(true)}
            />
          )}
          {after}
        </span>
      ) : (
        <span className="type-paragraph-s tracking-[0.01em]">{copy.global}</span>
      )}
    </Surface>
  );
}
