export interface LetterboxdFilm {
  id: string;
  title: string;
  year?: string;
  rating?: string;
  posterUrl?: string;
  link: string;
  note?: string;
}

export const LETTERBOXD_PROFILE_URL = "https://letterboxd.com/i_adhii/";
export const LETTERBOXD_RSS_URL = "https://letterboxd.com/i_adhii/rss/";

function decodeEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .trim();
}

function extractTag(block: string, tag: string): string | undefined {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(
    new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, "i")
  );
  if (!match?.[1]) return undefined;
  const cleaned = decodeEntities(match[1]);
  return cleaned || undefined;
}

function formatStarRating(raw?: string): string | undefined {
  if (!raw) return undefined;
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) return undefined;
  const full = Math.floor(num);
  const half = num - full >= 0.5 ? "½" : "";
  return `${"★".repeat(full)}${half}`;
}

function extractPosterAndNote(description?: string): {
  posterUrl?: string;
  note?: string;
} {
  if (!description) return {};
  const imgMatch = description.match(/<img[^>]+src=["']([^"']+)["']/i);
  const posterUrl = imgMatch?.[1];

  const textOnly = description
    .replace(/<img[^>]*>/gi, "")
    .replace(/<\/p>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!textOnly || /^watched on\s+/i.test(textOnly)) {
    return { posterUrl };
  }

  const trimmedNote =
    textOnly.length > 110 ? `${textOnly.slice(0, 107).trimEnd()}…` : textOnly;
  return { posterUrl, note: trimmedNote };
}

/**
 * Server-side fetch of Adithyen's public Letterboxd RSS feed.
 * Safely returns an empty array if the feed is unavailable.
 */
export async function getRecentLetterboxdFilms(
  limit = 6
): Promise<LetterboxdFilm[]> {
  try {
    const res = await fetch(LETTERBOXD_RSS_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });
    if (!res.ok) return [];

    const xml = await res.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
    const films: LetterboxdFilm[] = [];

    for (const itemXml of itemMatches) {
      if (films.length >= limit) break;

      const link = extractTag(itemXml, "link");
      const rawTitle = extractTag(itemXml, "title");
      const filmTitle =
        extractTag(itemXml, "letterboxd:filmTitle") ??
        rawTitle?.replace(/,\s*\d{4}.*$/, "").trim();

      if (!filmTitle || !link) continue;

      const year = extractTag(itemXml, "letterboxd:filmYear");
      const rating = formatStarRating(
        extractTag(itemXml, "letterboxd:memberRating")
      );
      const description = extractTag(itemXml, "description");
      const { posterUrl, note } = extractPosterAndNote(description);
      const guid = extractTag(itemXml, "guid") ?? `${link}-${films.length}`;

      films.push({
        id: guid,
        title: filmTitle,
        year,
        rating,
        posterUrl,
        link,
        note,
      });
    }

    return films;
  } catch {
    return [];
  }
}
