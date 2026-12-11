const FALLBACK_SITE_URL = "https://visionxinnovations.com";

export function getSiteUrl(): string {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    FALLBACK_SITE_URL;

  return configuredUrl.replace(/\/+$/, "");
}
