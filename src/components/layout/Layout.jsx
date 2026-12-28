import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "../ui/SEO";
import { pageMeta } from "../../data/seo";

const aliases = {
  projects: "products",
  freightos: "products",
  "freightos-features": "products",
  packages: "solutions",
  problem: "solutions",
  "why-ourion": "company",
  whatsapp: "contact",
  "logistics-features": "logistics",
};
export default function Layout() {
  const { pathname, hash, key } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const meta =
    Object.values(pageMeta).find((entry) => entry.path === path) ||
    pageMeta.notFound;
  useEffect(() => {
    const id = hash.slice(1);
    const el =
      document.getElementById(id) ||
      document.getElementById(aliases[id]) ||
      (path === "/products" && ["logistics", "logistics-features"].includes(id)
        ? document.getElementById("cargoos")
        : null);
    if (el) {
      const smooth =
        key !== "default" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        block: "start",
        behavior: smooth ? "smooth" : "instant",
      });
      if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
      el.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      if (key !== "default")
        document.querySelector("main").focus({ preventScroll: true });
    }
  }, [path, hash, key]);
  return (
    <MotionConfig reducedMotion="user">
      <SEO {...meta} />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  );
}
