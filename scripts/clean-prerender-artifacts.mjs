import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(rootDir, "..", "dist");
const assetsDir = path.join(distDir, "assets");

// Remove orphaned SSR/prerender bundles that are not referenced by pages.
if (fs.existsSync(assetsDir)) {
  for (const file of fs.readdirSync(assetsDir)) {
    if (file.startsWith("prerender-") || file.endsWith(".map")) {
      fs.unlinkSync(path.join(assetsDir, file));
    }
  }
}

function clearRoot(html) {
  return html.replace(
    /(<div id="root"[^>]*>)([\s\S]*?)(<\/div>)/i,
    "$1$3"
  );
}

function setTitle(html, title) {
  return html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
}

function stripSeoTags(html) {
  return html
    .replace(
      /<meta\b[^>]*(?:name="(?:description|robots)"|property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\s*/gi,
      ""
    )
    .replace(/<link\b[^>]*rel="canonical"[^>]*>\s*/gi, "");
}

function appendBeforeHeadClose(html, markup) {
  return html.replace(/<\/head>/i, `${markup}\n</head>`);
}

/**
 * SPA fallback for unknown routes: empty #root so React can mount the branded
 * 404 without hydrating against homepage markup.
 */
const indexPath = path.join(distDir, "index.html");
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, "utf8");
  html = clearRoot(html);
  html = setTitle(html, "Ourion");
  html = stripSeoTags(html);
  html = appendBeforeHeadClose(
    html,
    [
      '<meta name="robots" content="noindex, follow">',
      '<meta name="description" content="The page you requested could not be found.">',
    ].join("\n")
  );

  fs.writeFileSync(path.join(distDir, "spa-fallback.html"), html);
}
