import { useRef } from "react";
import { Expand, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { enquiry } from "../../data/portfolio";

const heights = {
  cargo: 968,
  produce: 940,
  hotel: 873,
  maritime: 923,
  vision: 952,
  "business-os": 960,
  advisory: 852,
  "ai-enablement": 943,
};
const descriptions = {
  cargo: "A shipment’s route through an airport warehouse",
  produce: "Fresh stock arranged by batch in a chilled warehouse",
  hotel: "A hotel floor plan showing a guest route from reception",
  maritime: "A ship in dry dock for maintenance",
  vision: "Illustrative camera counts for incoming and outgoing goods",
  "business-os": "A shop, warehouse and finance office linked for analysis",
  advisory: "A handover between office and warehouse teams",
  "ai-enablement": "A message passing through processing to a checklist",
};
export function Model({ image, priority = false }) {
  return (
    <picture className="model">
      <source
        type="image/webp"
        sizes="(max-width: 760px) 94vw, (max-width: 1400px) 48vw, 660px"
        srcSet={[480, 768, 1086]
          .map(
            (width) => "/art/" + image + "-" + width + ".webp " + width + "w",
          )
          .join(", ")}
      />
      <img
        src={"/art/" + image + ".jpg"}
        draggable="false"
        alt={descriptions[image]}
        width="1086"
        height={heights[image]}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export function Action({ to, children, variant = "", down = false }) {
  const Icon = down ? ArrowRight : ArrowUpRight;
  return (
    <Link className={"action " + variant} to={to}>
      {children}
      <Icon size={18} aria-hidden="true" />
    </Link>
  );
}
export function Intro({ label, title, children }) {
  return (
    <div className="wrap introduction">
      <div className="eyebrow">{label}</div>
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}
export function Invitation({ item, heading }) {
  return (
    <section id="contact" className="invite">
      <div className="wrap">
        <h2>
          {heading ||
            (item?.industry
              ? "Explore Ourion " + item.name + " with us."
              : "Build with Ourion.")}
        </h2>
        {item?.next && <p>{item.next}</p>}
        <Action to={item ? enquiry(item) : "/contact"}>
          {item?.cta || "Talk to Ourion"}
        </Action>
      </div>
    </section>
  );
}
export function Steps({ steps }) {
  return (
    <ol className="steps">
      {steps.map(([title, text], i) => (
        <li key={title}>
          <span className="micro">0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
export function DetailModel({ item, priority }) {
  const viewer = useRef(null);
  return (
    <div className="art-view">
      <button
        className="art-open"
        aria-label={"Enlarge " + item.name + " illustration"}
        aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()}
      >
        <Model image={item.image} priority={priority} />
        <span>
          <Expand size={18} />
        </span>
      </button>
      <dialog
        ref={viewer}
        aria-label={item.name + " illustration"}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <img
          src={"/art/" + item.image + "-1086.webp"}
          alt={descriptions[item.image]}
          width="1086"
          height={heights[item.image]}
          loading="lazy"
        />
        <button
          aria-label="Close illustration"
          onClick={() => viewer.current.close()}
        >
          <X />
        </button>
      </dialog>
    </div>
  );
}
export function Story({
  item,
  reverse = false,
  priority = false,
  detail = false,
}) {
  const Title = detail ? "h1" : "h2";
  return (
    <section id={item.id} className="canvas story">
      <div className={"wrap spread" + (reverse ? " reverse" : "")}>
        <div>
          <div className="eyebrow">{item.industry || item.audience}</div>
          <Title>Ourion {item.name}</Title>
          <p className="status">{item.maturity}</p>
          <p className="lead">{item.description}</p>
          <div className="actions">
            <Action to={detail ? enquiry(item) : item.path}>
              {detail ? item.cta : "Explore " + item.name}
            </Action>
            {detail && (
              <Action variant="textlink" to={item.path + "#" + item.demo}>
                {item.demoLabel}
              </Action>
            )}
          </div>
        </div>
        <DetailModel item={item} priority={priority} />
      </div>
    </section>
  );
}
export function Directory({ items }) {
  return (
    <div className="directory">
      {items.map((item) => (
        <Link key={item.id} to={item.path}>
          <span>{item.name}</span>
          <span>{item.use}</span>
          <small>{item.maturity}</small>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
