const COUNTRY_CODE = /^[A-Z]{2}$/;

export function normalizeCountryCode(value: string | null | undefined): string | null {
  if (!value) return null;
  const code = value.trim().toUpperCase();
  if (!COUNTRY_CODE.test(code) || code === "XX" || code === "T1") return null;
  return code;
}

export function countryName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
