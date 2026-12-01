// Only static public information pages; unknown, dynamic and private routes are excluded.
const PATHS = new Set(["/", "/about", "/academics", "/admissions", "/alumni", "/contact",
  "/events", "/events/archive", "/events/upcoming", "/facilities", "/gallery", "/news-events"]);
const HOSTS = new Set(["sjhsschools.in", "www.sjhsschools.in", "sjhsborabandain.vercel.app"]);
export const CONSENT_KEY = "sjhs-public-web-analytics-choice-v1";

export function isPublicAnalyticsPath(path: string | null): boolean {
  return !!path && PATHS.has(path);
}

function safePublicUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.port || url.username || url.password ||
        !HOSTS.has(url.hostname) || !PATHS.has(url.pathname) || url.search || url.hash) return null;
    return url;
  } catch { return null; }
}

export function maySendPageview(event: {type: string; url: string}, current: string,
  referrer: string, choice: string | null): boolean {
  if (choice !== "yes" || event.type !== "pageview") return false;
  const currentUrl = safePublicUrl(current);
  const eventUrl = safePublicUrl(event.url);
  if (!currentUrl || !eventUrl || currentUrl.href !== eventUrl.href) return false;
  // SDK derives referrer independently; never transmit a potentially identifying
  // external referrer, query, fragment, admin route, or dynamic path.
  if (referrer && !safePublicUrl(referrer)) return false;
  return true;
}
