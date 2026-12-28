import { PRERENDER_ROUTES } from "./src/data/prerenderRoutes.js";
import config from "./vercel.json";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function applyRedirects(server) {
  server.middlewares.use((req, res, next) => {
    if (!req.url) return next();
    const { pathname, search } = new URL(req.url, "http://127.0.0.1");
    const redirect = config.redirects.find(
      (rule) => rule.source === pathname.replace(/\/$/, ""),
    );
    if (!redirect) return next();
    res.writeHead(redirect.statusCode, {
      Location: redirect.destination + search,
    });
    res.end();
  });
}

/**
 * Serve empty spa-fallback.html for unknown preview paths so the branded
 * React 404 can mount without hydrating against homepage markup.
 */
function spaFallbackPreview() {
  const known = new Set(PRERENDER_ROUTES);

  return {
    name: "spa-fallback-preview",
    configureServer: applyRedirects,
    configurePreviewServer(server) {
      applyRedirects(server);
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const url = new URL(req.url, "http://127.0.0.1");
        if (url.pathname.includes(".")) return next();
        const pathname =
          url.pathname.length > 1 && url.pathname.endsWith("/")
            ? url.pathname.slice(0, -1)
            : url.pathname || "/";
        if (known.has(pathname)) {
          req.url =
            (pathname === "/" ? "" : pathname) + "/index.html" + url.search;
          return next();
        }
        req.url = `/spa-fallback.html${url.search}`;
        return next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallbackPreview()],
});
