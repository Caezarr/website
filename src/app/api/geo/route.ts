import { normalizeCountryCode } from "@/lib/visitor-country";

export const dynamic = "force-dynamic";

function isLocalHost(host: string | null): boolean {
  if (!host) return false;
  return host.startsWith("localhost") || host.startsWith("127.0.0.1");
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const override = normalizeCountryCode(url.searchParams.get("country"));
  const headerCountry = normalizeCountryCode(
    request.headers.get("x-vercel-ip-country") ??
      request.headers.get("cf-ipcountry") ??
      request.headers.get("x-country-code"),
  );
  const country =
    override ??
    headerCountry ??
    (isLocalHost(request.headers.get("host")) ? "BE" : null);

  return Response.json({ country });
}
