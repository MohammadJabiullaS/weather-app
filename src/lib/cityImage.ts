// Wikipedia's MediaWiki + REST APIs: free, keyless, CORS-enabled — used as a
// best-effort source for a representative city photo. Coverage is uneven:
// major cities almost always have one, small towns/villages sometimes only
// have a map or no image at all, so callers must handle a null result.

export interface CityImage {
  url: string;
  pageUrl: string;
  title: string;
}

const SEARCH_URL = 'https://en.wikipedia.org/w/api.php';
const SUMMARY_URL = 'https://en.wikipedia.org/api/rest_v1/page/summary';

export async function fetchCityImage(
  cityName: string,
  context: string | undefined,
  signal?: AbortSignal,
): Promise<CityImage | null> {
  const query = context ? `${cityName} ${context}` : cityName;
  const searchParams = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    srlimit: '1',
    origin: '*',
  });

  const searchRes = await fetch(`${SEARCH_URL}?${searchParams.toString()}`, { signal });
  if (!searchRes.ok) return null;
  const searchData = await searchRes.json();
  const title: string | undefined = searchData.query?.search?.[0]?.title;
  if (!title) return null;

  const summaryRes = await fetch(`${SUMMARY_URL}/${encodeURIComponent(title.replace(/ /g, '_'))}`, { signal });
  if (!summaryRes.ok) return null;
  const summary = await summaryRes.json();
  const thumbnail: string | undefined = summary.thumbnail?.source;
  if (!thumbnail) return null;

  return {
    // Use the thumbnail URL exactly as returned — Wikimedia's CDN only serves
    // a fixed set of pre-rendered widths per file and 400s on arbitrary ones,
    // so rewriting the encoded width (e.g. "/330px-" → "/200px-") is not safe.
    // It's only ever displayed at ~80px, so letting the browser downscale a
    // slightly larger image is a fine trade for reliability.
    url: thumbnail,
    pageUrl: summary.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
    title: summary.title ?? title,
  };
}
