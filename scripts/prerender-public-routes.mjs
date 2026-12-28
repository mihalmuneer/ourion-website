import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";
import { PRERENDER_ROUTES } from "../src/data/prerenderRoutes.js";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(rootDir, "..");
const distDir = path.join(projectRoot, "dist");
const tmpBundle = path.join(projectRoot, ".tmp", "prerender-bundle.mjs");

function enc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function serializeElement(element) {
  if (element == null) return "";
  if (typeof element !== "object") return String(element);
  if (Array.isArray(element)) return element.map(serializeElement).join("");
  const type = element.type;
  let html = `<${type}`;
  const props = element.props || {};
  let children = element.children;
  for (const prop of Object.keys(props)) {
    const value = props[prop];
    if (value == null) continue;
    if (prop === "children" || prop === "textContent") children = value;
    else html += ` ${prop}="${enc(value)}"`;
  }
  html += ">";
  if (!/link|meta|base/.test(type)) {
    if (children) html += serializeElement(children);
    html += `</${type}>`;
  }
  return html;
}

function setHtmlLang(html, lang) {
  if (!lang) return html;
  return html.replace(/<html\b([^>]*)>/i, (match, attrs) => {
    if (/\blang=/.test(attrs)) {
      return `<html${attrs.replace(/\blang="[^"]*"/, `lang="${enc(lang)}"`)}>`;
    }
    return `<html lang="${enc(lang)}"${attrs}>`;
  });
}

function setTitle(html, title) {
  if (!title) return html;
  const escaped = enc(title);
  if (/<title\b/i.test(html)) {
    return html.replace(
      /<title\b[^>]*>[\s\S]*?<\/title>/i,
      `<title>${escaped}</title>`,
    );
  }
  return html.replace(/<\/head>/i, `<title>${escaped}</title>\n</head>`);
}

function appendHead(html, head) {
  if (!head?.elements?.size) return html;
  const markup = Array.from(
    new Set(Array.from(head.elements).map(serializeElement)),
  ).join("\n");
  return html.replace(/<\/head>/i, `${markup}\n</head>`);
}

function injectRoot(html, body) {
  const rootOpen = /<div id="root"[^>]*>/i;
  if (!rootOpen.test(html)) {
    throw new Error("prerender: #root not found in template");
  }
  return html.replace(rootOpen, (match) => `${match}${body}`);
}

function routeOutputPath(route) {
  if (route === "/") return path.join(distDir, "index.html");
  const segment = route.replace(/^\/+|\/+$/g, "");
  return path.join(distDir, segment, "index.html");
}

async function bundlePrerenderEntry() {
  fs.mkdirSync(path.dirname(tmpBundle), { recursive: true });

  await esbuild.build({
    entryPoints: [path.join(projectRoot, "src", "prerender.jsx")],
    bundle: true,
    platform: "node",
    format: "esm",
    outfile: tmpBundle,
    jsx: "automatic",
    logLevel: "silent",
    packages: "external",
    plugins: [
      {
        name: "css-stub",
        setup(build) {
          build.onLoad({ filter: /\.css$/ }, () => ({
            contents: "export default {}",
            loader: "js",
          }));
        },
      },
    ],
  });
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error(
      "prerender: dist/index.html not found — run vite build first",
    );
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf8");
  fs.writeFileSync(
    path.join(distDir, "spa-fallback.html"),
    template.replace(
      "</head>",
      '<title>Ourion</title><meta name="robots" content="noindex, follow"></head>',
    ),
  );
  await bundlePrerenderEntry();

  const { prerender } = await import(pathToFileURL(tmpBundle).href);
  if (typeof prerender !== "function") {
    console.error("prerender: export prerender() not found");
    process.exit(1);
  }

  for (const route of PRERENDER_ROUTES) {
    const result = await prerender({
      ssr: true,
      url: route,
      route: { url: route },
    });
    const head = result?.head ?? { lang: "", title: "", elements: new Set() };
    const body = result?.html ?? "";

    let html = template;
    html = setHtmlLang(html, head.lang);
    html = setTitle(html, head.title);
    html = appendHead(html, head);
    html = injectRoot(html, body);

    const outputPath = routeOutputPath(route);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html);
  }

  fs.unlinkSync(tmpBundle);
  console.log(`Prerendered ${PRERENDER_ROUTES.length} pages:`);
  for (const route of PRERENDER_ROUTES) console.log(`  ${route}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
