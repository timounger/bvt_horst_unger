/**
 * Base path of the deployed site. Empty when served from the domain root
 * (www.bvt-unger.de), "/bvt_horst_unger" while it runs as a GitHub project page.
 * Next.js prefixes its own links and assets; plain `<img>` tags and metadata
 * icons need the prefix added by hand.
 *
 * @module
 */

/** Base path set at build time by the CI (configure-pages output). */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a root-relative public path with the base path.
 *
 * @param path - Root-relative path, e.g. "/img/horst-unger.webp".
 * @param basePath - Base path to prepend; defaults to the build's base path.
 * @returns The path as served by the deployed site.
 */
export function withBasePath(path: string, basePath: string = BASE_PATH): string {
  return `${basePath}${path}`;
}
