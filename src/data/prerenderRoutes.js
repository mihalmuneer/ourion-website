import { pageMeta } from "./seo.js";

export const PRERENDER_ROUTES = Object.values(pageMeta)
  .filter((meta) => !meta.robots?.includes("noindex"))
  .map((meta) => meta.path);
