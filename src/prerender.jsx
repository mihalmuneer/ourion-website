import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App.jsx";
import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from "./data/brand.js";
import { PRERENDER_ROUTES } from "./data/prerenderRoutes.js";
import { pageMeta } from "./data/seo.js";

function normalizePath(url = "/") {
  if (!url || url === "/") return "/";
  const path = url.split("?")[0].split("#")[0];
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function resolveMeta(pathname) {
  const match = Object.values(pageMeta).find(
    (entry) => entry.path === pathname,
  );
  if (match) return match;
  throw new Error("No metadata for " + pathname);
}

function buildHeadElements(meta) {
  const path = meta.path === "/" ? "/" : meta.path;
  const canonical = `${SITE_URL}${path === "/" ? "/" : path}`;
  const robots = meta.robots || "index, follow";

  return new Set([
    { type: "meta", props: { name: "description", content: meta.description } },
    { type: "meta", props: { name: "robots", content: robots } },
    { type: "link", props: { rel: "canonical", href: canonical } },
    { type: "meta", props: { property: "og:site_name", content: SITE_NAME } },
    { type: "meta", props: { property: "og:type", content: "website" } },
    { type: "meta", props: { property: "og:url", content: canonical } },
    { type: "meta", props: { property: "og:title", content: meta.title } },
    {
      type: "meta",
      props: { property: "og:description", content: meta.description },
    },
    {
      type: "meta",
      props: {
        property: "og:image",
        content: meta.share ? SITE_URL + meta.share : OG_IMAGE_URL,
      },
    },
    { type: "meta", props: { property: "og:image:width", content: "1200" } },
    { type: "meta", props: { property: "og:image:height", content: "630" } },
    { type: "meta", props: { property: "og:locale", content: "en_GB" } },
    {
      type: "meta",
      props: { name: "twitter:card", content: "summary_large_image" },
    },
    { type: "meta", props: { name: "twitter:title", content: meta.title } },
    {
      type: "meta",
      props: { name: "twitter:description", content: meta.description },
    },
    {
      type: "meta",
      props: {
        name: "twitter:image",
        content: meta.share ? SITE_URL + meta.share : OG_IMAGE_URL,
      },
    },
  ]);
}

/**
 * Build-time prerender entry used by scripts/prerender-public-routes.mjs.
 * Renders the existing React tree per route — no content or design changes.
 */
export async function prerender(data) {
  const pathname = normalizePath(data?.url || "/");
  const meta = resolveMeta(pathname);

  const html = renderToString(
    <StaticRouter location={pathname}>
      <AppRoutes />
    </StaticRouter>,
  );

  return {
    html,
    links: new Set(PRERENDER_ROUTES),
    head: {
      lang: "en-GB",
      title: meta.title,
      elements: buildHeadElements(meta),
    },
  };
}
