import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import Button from "../ui/Button";
import { NavbarLogo } from "../ui/Logo";
import {
  NAV_LINKS,
  PRIMARY_CTA_LABEL,
  WHATSAPP_LINK,
} from "../../data/content";

const SCROLL_THRESHOLD = 32;

const navClass = ({ isActive }) =>
  `block rounded-md px-3 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ourion-blue md:inline-flex md:min-h-0 md:px-0 md:py-0 ${
    isActive
      ? "text-ourion-white md:text-ourion-blue-bright"
      : "text-ourion-silver hover:text-ourion-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuId = useId();
  const menuButtonRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "border-ourion-border bg-ourion-black/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-ourion-border/80 bg-ourion-black/90"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[88rem] items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:gap-4 sm:px-6 lg:px-12 xl:px-16 ${
          scrolled
            ? "h-[60px] sm:h-[64px]"
            : "h-[72px] sm:h-[76px] lg:h-[80px]"
        }`}
      >
        <Link
          to="/"
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ourion-blue"
          onClick={() => setOpen(false)}
          aria-label="Ourion home"
        >
          <NavbarLogo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={navClass}
              aria-current={undefined}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 md:block">
          <Button href={WHATSAPP_LINK} size="sm">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>

        <button
          type="button"
          ref={menuButtonRef}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ourion-silver focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ourion-blue md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            className="border-t border-ourion-border bg-ourion-surface md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {NAV_LINKS.map((link, i) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={navClass}
                  onClick={() => setOpen(false)}
                  {...(i === 0
                    ? {
                        ref: firstLinkRef,
                      }
                    : {})}
                >
                  {link.label}
                </NavLink>
              ))}
              <Button
                href={WHATSAPP_LINK}
                size="md"
                className="mt-3 w-full"
              >
                {PRIMARY_CTA_LABEL}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
