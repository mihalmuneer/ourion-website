import { useRef, useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { products, technology, services } from "../../data/portfolio";
import { LOGO_NAV } from "../../data/brand";

const groups = [
  ["Products", "/products", products, "All products"],
  ["Technology", "/technology", technology, "Technology overview"],
  ["Industries", "/industries"],
  ["Services", "/solutions", services, "All services"],
  ["Company", "/company"],
];

function MenuContent({ to, label, items }) {
  const { pathname, hash } = useLocation();
  return (
    <div className="wrap menucontent">
      <div className="menu-section">
        <NavLink end to={to}>
          {label}
          <ArrowUpRight size={17} />
        </NavLink>
        <div>
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              aria-current={
                pathname + hash === item.path
                  ? hash
                    ? "location"
                    : "page"
                  : undefined
              }
            >
              <img
                width="56"
                height="50"
                loading="lazy"
                src={"/art/" + item.image + "-480.webp"}
                alt=""
              />
              <span>
                <b>{item.name}</b>
                <small>{item.use || item.audience}</small>
                {item.use && <small>{item.maturity}</small>}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function Navbar() {
  const { pathname } = useLocation();
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState("");
  const header = useRef(null);
  const toggle = useRef(null);
  const trigger = useRef(null);
  const timer = useRef(null);
  const hovered = useRef(false);

  function close() {
    clearTimeout(timer.current);
    setOpen("");
    setMobile(false);
  }
  function hover(e, name) {
    if (
      e.pointerType !== "mouse" ||
      !window.matchMedia("(min-width:961px) and (hover:hover)").matches
    )
      return;
    clearTimeout(timer.current);
    if (
      open === name ||
      header.current.querySelector(".submenu :focus-visible")
    )
      return;
    const button = e.currentTarget.querySelector("button");
    timer.current = setTimeout(() => {
      hovered.current = true;
      trigger.current = button;
      setOpen(name);
    }, 150);
  }
  useEffect(() => {
    const outside = (e) => {
      if (!header.current?.contains(e.target)) close();
    };
    const esc = (e) => {
      if (e.key !== "Escape") return;
      clearTimeout(timer.current);
      if (open) {
        setOpen("");
        if (header.current.contains(document.activeElement))
          trigger.current?.focus();
      } else if (mobile) {
        close();
        toggle.current?.focus();
      }
    };
    const media = window.matchMedia("(max-width:960px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    window.addEventListener("popstate", close);
    media.addEventListener("change", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("popstate", close);
      media.removeEventListener("change", close);
    };
  }, [open, mobile]);
  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
      onPointerLeave={(e) => {
        clearTimeout(timer.current);
        if (
          !mobile &&
          e.pointerType === "mouse" &&
          !header.current.querySelector(":focus-visible")
        )
          setOpen("");
      }}
    >
      <div
        className="wrap mast"
        onClick={(e) => {
          if (e.target.closest("a")) close();
        }}
      >
        <Link className="brand" to="/" aria-label="Ourion home">
          <img src={LOGO_NAV} alt="Ourion" width="620" height="153" />
        </Link>
        <button
          type="button"
          className="hamburger"
          ref={toggle}
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setOpen("");
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main"
          id="navigation"
          className={mobile ? "opened" : ""}
        >
          {groups.map(([name, to, items, label]) => {
            const expanded = open === name;
            return (
              <div
                key={name}
                className="navitem"
                onPointerEnter={(e) => hover(e, items ? name : "")}
                onPointerLeave={() => clearTimeout(timer.current)}
                onBlur={(e) => {
                  if (
                    expanded &&
                    e.relatedTarget &&
                    !e.currentTarget.contains(e.relatedTarget)
                  )
                    setOpen("");
                }}
              >
                <div className="navline">
                  <NavLink to={to} className={items ? "plain-nav" : undefined}>
                    {name}
                  </NavLink>
                  {items && (
                    <button
                      type="button"
                      aria-label={name + " menu"}
                      aria-controls={name + "-menu"}
                      aria-expanded={expanded}
                      className={
                        pathname === to || pathname.startsWith(to + "/")
                          ? "active"
                          : ""
                      }
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          clearTimeout(timer.current);
                          hovered.current = false;
                          trigger.current = e.currentTarget;
                          setOpen(name);
                          requestAnimationFrame(() =>
                            document
                              .getElementById(name + "-menu")
                              ?.querySelector("a")
                              ?.focus(),
                          );
                        }
                      }}
                      onClick={(e) => {
                        clearTimeout(timer.current);
                        trigger.current = e.currentTarget;
                        setOpen(
                          expanded && !(hovered.current && e.detail)
                            ? ""
                            : name,
                        );
                        hovered.current = false;
                      }}
                    >
                      {name}
                      <ChevronDown size={15} />
                    </button>
                  )}
                </div>
                {items && (
                  <div
                    hidden={!expanded}
                    id={name + "-menu"}
                    className="submenu"
                  >
                    <MenuContent to={to} items={items} label={label} />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <Link className="talk" to="/contact">
          Talk to Ourion <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
