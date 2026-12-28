// Run after npm run build. Reads the initial documents, without executing React.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PRERENDER_ROUTES } from "../src/data/prerenderRoutes.js";
import { pageMeta } from "../src/data/seo.js";
import { SITE_URL } from "../src/data/brand.js";
import { resolveSubject } from "../src/data/portfolio.js";
const read = (path) => readFileSync("dist/" + path, "utf8");
const config = JSON.parse(readFileSync("vercel.json", "utf8"));
const fallback = new RegExp("^" + config.rewrites[0].source + "$");
const routes = new Map(
  PRERENDER_ROUTES.map((path) => [
    path,
    read(path.slice(1) + (path === "/" ? "" : "/") + "index.html"),
  ]),
);
const sitemap = read("sitemap.xml");
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(),
  PRERENDER_ROUTES.map((path) => SITE_URL + path).sort(),
);
const titles = new Set(),
  descriptions = new Set(),
  images = new Set(),
  links = new Set();
for (const [path, html] of routes) {
  const meta = Object.values(pageMeta).find((m) => m.path === path);
  for (const [set, value] of [
    [titles, meta.title],
    [descriptions, meta.description],
    [images, meta.share],
  ]) {
    assert(!set.has(value), value);
    set.add(value);
  }
  assert(!fallback.test(path), path);
  assert.doesNotMatch(html, /selected work|href="\/projects/i);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert.doesNotMatch(html, /localhost|vercel\.app|noindex|127\.0\.0\.1/);
  for (const str of [
    "<title>" + meta.title + "</title>",
    'rel="canonical" href="' + SITE_URL + path + '"',
    'name="description" content="' + meta.description + '"',
    'property="og:url" content="' + SITE_URL + path + '"',
    'name="twitter:title" content="' + meta.title + '"',
    'property="og:title" content="' + meta.title + '"',
    'property="og:image" content="' + SITE_URL + meta.share + '"',
    'name="twitter:image" content="' + SITE_URL + meta.share + '"',
  ]) {
    assert(html.includes(str), path + " missing " + str);
  }
  assert(existsSync("dist" + meta.share));
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="([^"]*)"/gi)) {
    assert(href && href !== "#", path);
    const url = new URL(href.replaceAll("&amp;", "&"), SITE_URL + path);
    if (url.origin !== SITE_URL) continue;
    links.add(url.href);
    assert(routes.has(url.pathname), url.href);
    if (url.hash)
      assert(
        routes.get(url.pathname).includes('id="' + url.hash.slice(1) + '"'),
        url.href,
      );
    if (url.searchParams.has("product"))
      assert(resolveSubject(url.searchParams), url.href);
  }
}
assert(!resolveSubject(new URLSearchParams("product=cargoos&intent=pilot")));
assert(!resolveSubject(new URLSearchParams("product=unknown&intent=review")));
assert(!routes.has("/projects") && !existsSync("dist/projects/index.html"));
assert(!fallback.test("/projects"));
assert.match(routes.get("/products/cargoos"), /Sample shipment lookup/);
assert.match(routes.get("/solutions"), /Sample sales handover/);
assert(fallback.test("/about") && fallback.test("/products/unknown"));
assert(!fallback.test("/assets/file.js"));
assert.match(read("spa-fallback.html"), /id="root"><\/div>/);
assert.doesNotMatch(read("spa-fallback.html"), /<h1|rel="canonical"/);
assert.match(read("spa-fallback.html"), /noindex/);
assert.deepEqual(
  config.redirects.map((r) => [r.source, r.destination, r.statusCode]),
  [
    ["/home", "/", 308],
    ["/services", "/solutions", 308],
    ["/projects", "/products", 308],
  ],
);
console.log(
  routes.size +
    " initial HTML documents and " +
    links.size +
    " internal destinations verified.",
);
