// Shared, side-effect-free tenant hostname and public URL rules.
export const ROOT_DOMAIN = "webfikra.com";
const reserved = new Set(["www","admin","api","mail","smtp","imap","pop","ftp","dns","ns1","ns2","3lmashi","autodiscover","autoconfig","webmail"]);
export function isClientSlug(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(slug) && !reserved.has(slug);
}
export function clientSlugFromHost(host: string): string | null {
  const suffix = "." + ROOT_DOMAIN;
  const normalized = host.toLowerCase().replace(/:\d+$/, "");
  if (!normalized.endsWith(suffix)) return null;
  const slug = normalized.slice(0, -suffix.length);
  return isClientSlug(slug) ? slug : null;
}
export function clientUrl(slug: string): string {
  return isClientSlug(slug) ? "https://" + slug + "." + ROOT_DOMAIN : "https://" + ROOT_DOMAIN + "/r/" + encodeURIComponent(slug);
}
