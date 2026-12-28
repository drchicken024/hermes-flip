// Photo lookups, called straight from the page. Wikipedia and Commons allow this from any origin.

const SKIP = /\.svg|icon|logo|map|flag|seal|coat_of_arms|signature|diagram/i;
const WIDTH = 640;

type Page = { index?: number; title?: string; thumbnail?: { source?: string }; imageinfo?: { thumburl?: string; url?: string; mime?: string }[] };

async function query(host: string, params: Record<string, string>): Promise<Page[]> {
  const url = `https://${host}/w/api.php?${new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", ...params })}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`${host} ${response.status}`);
  const data: { error?: unknown; query?: { pages?: Page[] } } = await response.json();
  if (data.error) throw new Error(`${host} error`);
  return (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

const usable = (url: string | undefined): url is string => !!url && url.startsWith("https://") && !SKIP.test(url);
const words = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3);

/** The lead photo of the article with exactly this title. */
export async function articlePhotos(title: string): Promise<string[]> {
  const pages = await query("en.wikipedia.org", { titles: title, redirects: "1", prop: "pageimages", piprop: "thumbnail", pithumbsize: String(WIDTH) });
  return pages.map((page) => page.thumbnail?.source).filter(usable);
}

/** Lead photos of articles whose title shares a word with the query, then Commons files. */
export async function foundPhotos(q: string): Promise<string[]> {
  const images: string[] = [];
  const add = (url: string | undefined) => { if (usable(url) && !images.includes(url)) images.push(url); };
  const wanted = new Set(words(q));
  const articles = await query("en.wikipedia.org", { generator: "search", gsrsearch: q, gsrlimit: "6", prop: "pageimages", piprop: "thumbnail", pithumbsize: String(WIDTH) });
  articles.filter((page) => words(page.title ?? "").some((w) => wanted.has(w))).forEach((page) => add(page.thumbnail?.source));
  const terms = q.split(/\s+/);
  for (const t of new Set([q, terms.slice(0, 3).join(" "), terms.slice(0, 2).join(" ")])) {
    if (images.length >= 3) break;
    const files = await query("commons.wikimedia.org", { generator: "search", gsrsearch: `${t} filetype:bitmap`, gsrnamespace: "6", gsrlimit: "6", prop: "imageinfo", iiprop: "url|mime", iiurlwidth: String(WIDTH) });
    files.forEach((page) => { const info = page.imageinfo?.[0]; if (info?.mime?.startsWith("image/")) add(info.thumburl ?? info.url); });
  }
  return images.slice(0, 4);
}
