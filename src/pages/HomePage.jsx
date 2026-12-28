import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { products, byId } from "../data/portfolio";
import { Action, Invitation } from "../components/ui/Editorial";
import { FieldPhoto, MarginStory } from "../components/OperationStory";
import VisionDemo from "../components/VisionDemo";
import { ServiceOverview } from "./SolutionsPage";

function City() {
  return (
    <section id="home" className="hero">
      <div className="wrap herocopy">
        <h1>
          Intelligence for
          <br /> the <span>physical world.</span>
        </h1>
        <p>
          Ourion builds software and develops AI for teams moving freight,
          managing fresh stock and welcoming guests.
        </p>
        <div className="actions">
          <Link className="action" to="#products">
            Explore our products <ArrowDown size={18} />
          </Link>
          <Action to="/contact" variant="outline">
            Talk to Ourion
          </Action>
        </div>
      </div>
      <div className="scene">
        <picture>
          <source
            media="(max-width:760px)"
            type="image/webp"
            srcSet="/art/waterfront-540.webp 540w, /art/waterfront-990.webp 990w"
            sizes="100vw"
          />
          <source media="(max-width:760px)" srcSet="/art/waterfront.jpg" />
          <source
            type="image/webp"
            srcSet="/art/city-1100.webp 1100w, /art/city-1672.webp 1672w"
            sizes="100vw"
          />
          <img
            width="1672"
            height="941"
            src="/art/city.jpg"
            alt="A waterfront hotel, greenhouse, cargo warehouse and ship at dusk"
            fetchPriority="high"
          />
        </picture>
        <svg
          className="city-routes"
          aria-hidden="true"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <path
            className="desktop-map"
            pathLength="1"
            d="M560 426Q650 324 890 450 Q770 386 860 288 Q796 187 610 174 Q655 285 560 426"
          />
          <path
            className="tablet-map"
            pathLength="1"
            d="M590 426Q650 324 890 450 Q770 386 860 288 Q796 187 610 174 Q655 285 590 426"
          />
          <path
            className="phone-map"
            pathLength="1"
            d="M350 432Q460 332 790 462 Q663 362 750 282 Q580 182 330 180 Q427 276 350 432"
          />
        </svg>
        {products.map((item) => (
          <Link
            key={item.id}
            className={"pin " + item.id}
            to={item.path}
            aria-label={"Explore Ourion " + item.name}
          >
            <span>
              {item.name} <ArrowUpRight size={13} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Explorer() {
  const [selected, setSelected] = useState(byId.produceos);
  const reduced = useReducedMotion();
  function switchProduct(direction) {
    const index = products.indexOf(selected);
    setSelected(
      products[(index + direction + products.length) % products.length],
    );
  }
  return (
    <section className="canvas blockpad" id="products">
      <div className="wrap">
        <div className="sectionline">
          <h2>Operating systems for real industries.</h2>
          <Link className="inline-link" to="/products">
            All products <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="explore-controls">
          <div className="selector" role="group" aria-label="Explore a product">
            {products.map((item) => (
              <button
                key={item.id}
                aria-pressed={selected === item}
                onKeyDown={(event) => {
                  if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
                  const next =
                    products.indexOf(item) +
                    (event.key === "ArrowRight" ? 1 : -1);
                  const button =
                    event.currentTarget.parentElement.children[
                      (next + products.length) % products.length
                    ];
                  button.focus();
                  button.click();
                }}
                onClick={() => setSelected(item)}
              >
                {selected === item && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="current-product"
                    transition={{
                      duration: reduced ? 0 : 0.37,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                )}
                {item.name}
              </button>
            ))}
          </div>
          <div className="paging">
            <button
              aria-label="Previous product"
              onClick={() => switchProduct(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <button aria-label="Next product" onClick={() => switchProduct(1)}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <motion.div
          className="spread exhibit"
          onPanEnd={(_, info) => {
            const { x, y } = info.offset;
            if (Math.abs(x) > 55 && Math.abs(x) > 1.5 * Math.abs(y))
              switchProduct(x < 0 ? 1 : -1);
          }}
        >
          <div aria-live="polite" aria-atomic="true">
            <div key={selected.id} className="selection-copy">
              <p className="status">
                {selected.industry} · {selected.maturity}
              </p>
              <h3>{selected.headline}</h3>
              <p className="lead">{selected.description}</p>
              <Action to={selected.path}>Explore {selected.name}</Action>
            </div>
          </div>
          <motion.div
            key={selected.id}
            className="product-window"
            initial={reduced ? false : { scale: 0.96, x: 22, opacity: 0.8 }}
            animate={{ scale: 1, x: 0, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <FieldPhoto item={selected} />
            <span aria-hidden="true" className="window-index">
              0{products.indexOf(selected) + 1} / 04
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <City />
      <nav
        className="wrap chapter-nav"
        aria-label="Explore the Ourion ecosystem"
      >
        <Link to="#products">
          <b>Industry software</b>
          <span>Explore four operating systems</span>
          <ArrowDown size={18} />
        </Link>
        <Link to="#reconciliation">
          <b>Ourion Vision</b>
          <span>Try a simulated delivery check</span>
          <ArrowDown size={18} />
        </Link>
        <Link to="#margin">
          <b>AI Business OS</b>
          <span>Trace a change in margin</span>
          <ArrowDown size={18} />
        </Link>
      </nav>
      <Explorer />
      <VisionDemo />
      <MarginStory />
      <div className="wrap crosslinks">
        <Link to="/industries">
          <FieldPhoto item={byId.maritime} />
          Explore industries <ArrowUpRight />
        </Link>
        <Link to="/technology">
          <FieldPhoto item={byId.cargoos} />
          Explore technology <ArrowUpRight />
        </Link>
      </div>
      <ServiceOverview />
      <section className="company-intro night" id="company">
        <div className="wrap">
          <h2>Ourion.</h2>
          <div>
            <p>
              A UK technology company building industry software and developing
              AI for the physical economy. Our work starts where goods change
              hands, stock moves and guests arrive.
            </p>
            <Action variant="textlink" to="/company">
              About Ourion
            </Action>
          </div>
        </div>
      </section>
      <Invitation />
    </>
  );
}
