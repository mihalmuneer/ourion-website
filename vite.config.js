import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Serve empty spa-fallback.html for unknown preview paths so the branded
 * React 404 can mount without hydrating against homepage markup.
 */
function spaFallbackPreview() {
  const known = new Set([
    "/",
    "/solutions",
    "/projects",
    "/contact",
    "/privacy",
  ]);

  return {
    name: "spa-fallback-preview",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) return next();
        const url = new URL(req.url, "http://127.0.0.1");
        if (url.pathname.includes(".")) return next();
        const pathname =
          url.pathname.length > 1 && url.pathname.endsWith("/")
            ? url.pathname.slice(0, -1)
            : url.pathname || "/";
        if (known.has(pathname)) return next();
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
