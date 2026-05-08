/** 站点绝对 URL，用于 canonical、JSON-LD 等 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://qishutong.com";
  return raw.replace(/\/$/, "");
}
