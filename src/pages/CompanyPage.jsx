import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Action } from "../components/ui/Editorial";
import { MARKETS_SERVED } from "../data/brand";
import { byId, enquiry } from "../data/portfolio";
import "./company.css";

const layers = [
  {
    name: "Software",
    title: "Industry operating systems",
    copy: "A freight forwarder needs to trace a charge back to a booking. A fresh produce distributor needs to know which batch to sell first. We built CargoOS and ProduceOS around those decisions. ProduceOS is ready for deployment.",
    link: "/products",
    action: "Explore our products",
  },
  {
    name: "Vision",
    title: "Ourion Vision",
    copy: "We’re developing machine vision to help teams check what crossed the loading bay against what their systems recorded. In our simulation, a receiving team can investigate a discrepancy before finance pays the invoice.",
    link: "/technology/vision#reconciliation",
    action: "Try the simulation",
  },
  {
    name: "AI",
    title: "Ourion AI Business OS",
    copy: "Our vision for AI Business OS is a place to ask questions across departments. A manager could investigate rising costs, see which orders or returns contributed and check the records behind each answer.",
    link: "/technology/ai-business-os#margin",
    action: "Explore the concept",
  },
];

// Each plane uses the same coordinate system, projected into an exploded view.
function Architecture({ selected }) {
  return (
    <svg className="company-stack" viewBox="0 0 540 480" aria-hidden="true">
      <defs>
        <linearGradient id="cut-glass" x2="0.85" y2="1">
          <stop stopColor="#62afff" stopOpacity=".46" />
          <stop offset=".52" stopColor="#1643a6" stopOpacity=".72" />
          <stop offset="1" stopColor="#428dff" stopOpacity=".52" />
        </linearGradient>
        <linearGradient id="glass-edge">
          <stop stopColor="#80dbff" />
          <stop offset=".48" stopColor="#1f5bd8" />
          <stop offset=".5" stopColor="#dbffff" />
          <stop offset=".52" stopColor="#3e9cff" />
          <stop offset="1" stopColor="#163d99" />
        </linearGradient>
        <pattern id="plane-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 25V0H25" stroke="#9aceff" strokeOpacity=".4" fill="none" />
          <circle cx="0" cy="0" r="2" fill="#a4dfff" />
        </pattern>
        <g id="glass">
          <path d="M-210 0L0 98 210 0V10L0 108 -210 10Z" fill="url(#glass-edge)" />
          <path d="M-210 0L0 -98 210 0 0 98Z" stroke="#c2e8ff" fill="url(#cut-glass)" />
        </g>
      </defs>
      <g transform="translate(270 355)">
        <path d="M-210 0V-228M0 98V-130M210 0V-228M0 -98V-326"
          stroke="#79bbff" strokeDasharray="3 5" opacity=".6" />
        {layers.map(({ name }, index) => (
          <g key={name} transform={"translate(0 " + -114 * index + ")"}>
            <g className={selected === index ? "lit-plane" : "dim-plane"}>
              <use href="#glass" />
              <g transform="matrix(.84 .392 -.84 .392 0 -98)">
                <rect width="250" height="250" fill="url(#plane-grid)" />
                <g fill="none" stroke="#def6ff" strokeWidth="2">
                  {index === 0 && (
                    <>
                      <path d="M25 75H125V175H225 M75 25V125H175V225" />
                      {[25, 75, 125, 175, 225].map((x, i) => (
                        <rect key={x} x={x - 13} y={[62,12,112,212,162][i]}
                          width="26" height="26" fill="#3986f6" />
                      ))}
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <path strokeWidth="5" d="M45 88V45H88M162 45H205V88M205 162V205H162M88 205H45V162" />
                      <circle cx="125" cy="125" r="52" />
                      <circle cx="125" cy="125" r="24" fill="#93d9ff" />
                      <path d="M125 21V229M21 125H229" />
                    </>
                  )}
                  {index === 2 && (
                    <>
                      {[55, 85].map(r => <circle key={r} cx="125" cy="125" r={r} opacity=".7" />)}
                      {Array.from({ length: 8 }, (_, i) => (
                        <g key={i} transform={"rotate(" + i * 45 + " 125 125)"}>
                          <path d="M125 125V40L164 86" />
                          <circle cx="125" cy="40" r="6" fill="#7aeaff" />
                        </g>
                      ))}
                      <circle cx="125" cy="125" r="15" fill="white" />
                    </>
                  )}
                </g>
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

function TechnologyDirection() {
  const [selected, select] = useState(0);
  return (
    <section className="company-research night" aria-labelledby="research-title">
      <div className="wrap">
        <div className="company-heading">
          <div className="eyebrow">Our technology</div>
          <h2 id="research-title">From operations to intelligence.</h2>
        </div>
        <Architecture selected={selected} />
        <div className="company-explorer">
          <div className="company-choices" role="group" aria-label="Explore our technology">
            {layers.map(({ name }, i) => (
              <button
                type="button"
                key={name}
                aria-pressed={selected === i}
                aria-controls={"direction-" + i}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="company-panels" aria-live="polite" aria-atomic="true">
            {layers.map(({ title, copy, action, link }, i) => (
              <div key={title} inert={selected !== i} id={"direction-" + i}>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Action variant="textlink" to={link}>{action}</Action>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CompanyPage() {
  return (
    <article className="about-ourion">
      <section className="company-hero night">
        <img
          src="/art/voyage-1902.webp"
          srcSet="/art/voyage-1100.webp 1100w, /art/voyage-1902.webp 1902w"
          sizes="(max-width: 760px) 155vw, 105vw"
          alt=""
          width="1902"
          height="827"
          fetchPriority="high"
        />
        <div className="wrap">
          <div className="eyebrow">About Ourion</div>
          <h1>Technology for a <span>world in motion.</span></h1>
          <p className="lead">
            Ourion is a UK enterprise technology company building industry
            operating systems and developing AI for the physical economy.
          </p>
          <Link className="mission-link" to="#mission">
            <span><ArrowDown size={18} aria-hidden="true" /></span>
            Our mission
          </Link>
        </div>
      </section>

      <section className="wrap company-mission" id="mission">
        <div>
          <div className="eyebrow">Our mission</div>
          <h2>Make the work behind every number visible.</h2>
        </div>
        <img
          src="/art/operations-1280.webp"
          srcSet="/art/operations-640.webp 640w, /art/operations-1280.webp 1280w"
          sizes="(max-width: 760px) 89vw, (max-width: 1650px) 44vw, 720px"
          width="1280"
          height="853"
          alt="Two people looking out over a distribution floor"
          loading="lazy"
        />
        <div className="mission-body">
          <p>
            When a director asks why margins fell, the answer might be in a
            loading bay, a cold store or a supplier’s invoice. Finding it can
            mean piecing together three teams’ accounts of the same day.
          </p>
          <p>
            Our ambition is to connect the physical events that shape a
            business to their financial impact. We want people across the
            enterprise to be able to trace a result to its source and act
            while they can still change it.
          </p>
          <Action variant="textlink" to="/industries">Explore our industries</Action>
        </div>
      </section>

      <TechnologyDirection />

      <section className="company-partner" id="contact">
        <div className="wrap">
          <div className="eyebrow">Partner with Ourion</div>
          <h2>What would you change about your industry?</h2>
          <p className="lead">
            We bring software engineering and AI expertise. You bring the
            knowledge that comes from running an operation. Together we can
            design a pilot around a problem your team faces every day.
          </p>
          <div className="actions">
            <Action to={enquiry(byId.company)}>{byId.company.cta}</Action>
            <Action variant="textlink" to="/solutions">Our enterprise services</Action>
          </div>
          <div className="company-markets">
            <h3>Markets we support</h3>
            <ul>{MARKETS_SERVED.map(market => <li key={market}>{market}</li>)}</ul>
          </div>
        </div>
      </section>
    </article>
  );
}
