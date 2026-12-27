import { createHmac, timingSafeEqual } from "node:crypto";
import sitemap from "@/app/sitemap";
import { getSiteUrl } from "@/lib/site-url";

const INDEXNOW_API = "https://api.indexnow.org/indexnow";
const RECENT_WINDOW_MS = 24 * 60 * 60 * 1000;
const SIGNATURE_MAX_AGE_MS = 5 * 60 * 1000;

function getKey(): string | null {
  return process.env.INDEXNOW_KEY ?? null;
}

/** Checks Sanity's `t=<ms>,v1=<base64url hmac>` webhook signature. */
function isValidSignature(header: string, body: string, secret: string): boolean {
  const match = header.match(/^t=(\d+),v1=([^,\s]+)$/);
  if (!match) return false;
  const [, timestamp, signature] = match;
  if (Math.abs(Date.now() - Number(timestamp)) > SIGNATURE_MAX_AGE_MS) return false;

  const expected = Buffer.from(
    createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("base64url"),
  );
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

/** Pages whose content changed in the last day, taken from the sitemap. */
async function getRecentUrls(): Promise<string[]> {
  const since = Date.now() - RECENT_WINDOW_MS;
  const entries = await sitemap();
  return entries
    .filter(({ lastModified }) => lastModified && new Date(lastModified).getTime() >= since)
    .map(({ url }) => url);
}

// Serves the key file for IndexNow verification (also at /indexnow-key.txt)
export async function GET() {
  const key = getKey();
  if (!key) {
    return new Response("INDEXNOW_KEY not set", { status: 500 });
  }
  return new Response(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

// Sanity webhook: submits recently changed URLs to IndexNow
export async function POST(request: Request) {
  const key = getKey();
  const secret = process.env.INDEXNOW_WEBHOOK_SECRET;
  if (!key || !secret) {
    return Response.json({ error: "IndexNow is not configured" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get("sanity-webhook-signature") ?? "";
  if (!isValidSignature(signature, body, secret)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const urlList = await getRecentUrls();
  if (urlList.length === 0) return Response.json({ submitted: 0 });

  const siteUrl = getSiteUrl();
  const res = await fetch(INDEXNOW_API, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteUrl).hostname,
      key,
      keyLocation: `${siteUrl}/indexnow-key.txt`,
      urlList,
    }),
  });

  return Response.json(
    { submitted: res.ok ? urlList.length : 0 },
    { status: res.ok ? 200 : 502 },
  );
}
