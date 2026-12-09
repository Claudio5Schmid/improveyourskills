import { updateTag } from "next/cache";

/**
 * All public content is behind one `unstable_cache` tagged "content"
 * (`src/content/content.ts`). Any admin save calls this so the site picks up
 * the change on the very next request instead of waiting for the 5-minute
 * TTL to tick over.
 *
 * `updateTag` instead of the old `revalidateTag`: since Next 16 the latter
 * needs a second argument (a cacheLife profile) and marks the entry stale for
 * that window. `updateTag` is the one that expires immediately, which is what
 * "on the very next request" means here. It may only be called from a Server
 * Action — every caller is one: the `actions.ts` of each admin area, all
 * marked "use server".
 */
export function refreshPublicContent(): void {
  updateTag("content");
}

/**
 * The gallery (`src/lib/gallery/data.ts`) is cached separately from the rest
 * of the content — different table, different admin surface, no reason to
 * invalidate one on every edit of the other.
 */
export function refreshGalleryPhotos(): void {
  updateTag("gallery");
}
