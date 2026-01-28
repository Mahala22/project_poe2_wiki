// Base wiki domain and URLs
export const WIKI_DOMAIN = 'www.poe2wiki.net';
export const WIKI_BASE_URL = `https://${WIKI_DOMAIN}`;
export const WIKI_API_URL = `${WIKI_BASE_URL}/w/api.php`;

// URL builder functions
export function getWikiPageUrl(pageName: string): string {
  return `${WIKI_BASE_URL}/wiki/${encodeURIComponent(pageName)}`;
}

export function getWikiImageUrl(imageName: string): string {
  const cleanName = imageName.replace(/ /g, '_');
  return `${WIKI_BASE_URL}/wiki/Special:Redirect/file/${cleanName}`;
}
