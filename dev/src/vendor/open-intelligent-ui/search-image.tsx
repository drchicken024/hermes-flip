import "./theme.css";
import "./photo.css";

import { ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { articlePhotos, foundPhotos } from "./photo-search";
import { cx, radius } from "./style";

// The published library's photo class: a Row sets a photo with it beside text (a media row).
const PHOTO_MARKER = "openui-intelligent-photo";

// Image search
const searches = new Map<string, Promise<string[]>>();

/**
 * Photo URLs for a query: the Wikipedia article with that exact title first
 * (right for a named place, dish or product), then a Wikipedia and
 * Commons search. Failures are retried next time.
 */
function searchImages(query: string): Promise<string[]> {
  let request = searches.get(query);
  if (!request) {
    request = Promise.all([
      articlePhotos(query).catch((): string[] => []),
      foundPhotos(query).catch((): string[] => []),
    ]).then(([article, found]) => {
      const all = [...article, ...found];
      if (!all.length) searches.delete(query);
      return [...new Set(all)];
    });
    if (searches.size > 200) searches.delete(searches.keys().next().value!);
    searches.set(query, request);
  }
  return request;
}

/** Search results for `query`, or undefined while waiting. */
function useImageSearch(query: string | null): string[] | undefined {
  const [result, setResult] = useState<{ query: string; images: string[] } | null>(null);
  useEffect(() => {
    if (!query) return;
    let active = true;
    searchImages(query).then((images) => {
      if (active) setResult({ query, images });
    });
    return () => {
      active = false;
    };
  }, [query]);
  return query && result?.query === query ? result.images : undefined;
}

type PhotoProps = { query: string; aspectRatio?: number | null; radius?: unknown; fit?: string | null };

/** The best search result for query, moving on to the next when one fails to load. */
export function Photo(props: PhotoProps) {
  const alt = typeof props.query === "string" ? props.query.trim() : "";
  const [failed, setFailed] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string | null>(null);
  const needSearch = alt.length > 2;
  const found = useImageSearch(needSearch ? alt : null);
  const current = found?.find((url) => !failed.includes(url));
  const settled = !current && (!needSearch || found !== undefined);
  const ratio = typeof props.aspectRatio === "number" && props.aspectRatio > 0.2 && props.aspectRatio < 5 ? props.aspectRatio : 1.5;
  return (
    <div
      className={cx("iui-image", PHOTO_MARKER, props.fit === "contain" && "is-contain", loaded === current && "is-loaded")}
      style={{ aspectRatio: ratio, borderRadius: radius(props.radius ?? "lg") }}
      role={current ? undefined : "img"}
      aria-label={current ? undefined : alt}
    >
      {current ? (
        <img
          key={current}
          src={current}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(current)}
          onError={() => setFailed((list) => [...list, current])}
        />
      ) : settled ? (
        <ImageIcon aria-hidden className="iui-image-empty" strokeWidth={1.5} />
      ) : null}
    </div>
  );
}
