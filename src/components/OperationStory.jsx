import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Action, DetailModel } from "./ui/Editorial";
import { byId } from "../data/portfolio";

// All values below belong to the illustrated walkthroughs, never customer records.
const scenes = {
  cargoos: {
    alt: "Air freight being loaded at dawn",
    label: "Air waybill · 042",
    states: [
      ["Booking", "£240 agreed"],
      ["Pickup", "8 cartons collected"],
      ["Statement", "£240 recorded"],
    ],
  },
  produceos: {
    alt: "Vine tomatoes in a produce crate",
    label: "Tomatoes · 2 batches",
    states: [
      ["In stock", "30 crates"],
      ["Shelf life", "2 and 5 days"],
      ["First pick", "Batch A"],
    ],
  },
  keyos: {
    alt: "Hotel reception with a wooden counter",
    label: "Guest guide · Ground floor",
    states: [
      ["Start", "Reception"],
      ["Directions", "Restaurant"],
      ["Assistance", "Front desk"],
    ],
  },
  maritime: {
    alt: "A container ship crossing open water",
    label: "Maintenance · Pump 02",
    states: [
      ["08:00", "Fault reported"],
      ["09:30", "Repair approved"],
      ["12:00", "Awaiting clearance"],
    ],
  },
};
export function FieldPhoto({ item, priority = false }) {
  const base = "/art/field-" + item.id + "-";
  return (
    <img
      className="field-photo"
      width="764"
      height="508"
      loading={priority ? "eager" : "lazy"}
      src={base + "764.webp"}
      srcSet={base + "480.webp 480w, " + base + "764.webp 764w"}
      sizes="(max-width:760px) 90vw, 48vw"
      alt={scenes[item.id].alt}
      draggable="false"
    />
  );
}
function Instrument({ id, stage }) {
  if (id === "produceos")
    return (
      <div className="shelf">
        {["A", "B"].map((name, i) => (
          <div key={name}>
            <span>{name}</span>
            <i
              style={{
                width: stage === 0 ? (i ? "60%" : "40%") : i ? "60%" : "24%",
                background: stage === 2 && !i ? "#85f2be" : undefined,
              }}
            />
            {stage === 0
              ? i
                ? "18 crates"
                : "12 crates"
              : i
                ? "5 days"
                : "2 days"}
          </div>
        ))}
      </div>
    );
  if (id === "keyos")
    return (
      <svg className="floorplan" viewBox="0 0 270 44" aria-hidden="true">
        <path
          stroke="#ffffff66"
          strokeWidth="16"
          strokeDasharray="35 3"
          d="M5 10H145 M5 36H240 M180 10H267"
        />
        <path
          stroke="#8eccff"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={stage === 0 ? 1 : 0}
          d="M18 23H160V4H235"
        />
        <circle cx="18" cy="23" r="5" fill="white" />
        {stage > 0 && <circle cx="235" cy="4" r="4" fill="#8eccff" />}
      </svg>
    );
  const labels =
    id === "cargoos"
      ? ["Booked", "Collected", "Billed"]
      : ["Fault", "Repair", "Review"];
  return (
    <div className="route-track">
      {labels.map((name, i) => (
        <span key={name} className={i <= stage ? "reached" : ""}>
          {name}
        </span>
      ))}
    </div>
  );
}
export function OperationStory({ item }) {
  const [stage, setStage] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const scene = scenes[item.id];
  const proposed = ["keyos", "maritime"].includes(item.id);
  return (
    <section id="workflow" className="wrap field-story blockpad">
      <div className="eyebrow">
        {proposed ? "Proposed workflow" : "Example workflow"}
      </div>
      <h2>{item.headline}</h2>
      <div className="story-grid">
        <div className="field-frame">
          <DetailModel item={item} />
          <div className="instrument">
            <div className="instrument-title">Sample data · {scene.label}</div>
            <div
              className="instrument-line"
              aria-live="polite"
              aria-atomic="true"
            >
              <span>{scene.states[stage][0]}</span>
              <b>{scene.states[stage][1]}</b>
            </div>
            <Instrument id={item.id} stage={stage} />
          </div>
        </div>
        <div className="story-notes">
          <p>{item.example}</p>
          {item.steps.map(([title, description], i) => (
            <div className="chapter" key={title}>
              <button
                aria-expanded={!collapsed && stage === i}
                aria-controls={"chapter-" + i}
                onClick={() => {
                  setCollapsed(stage === i && !collapsed);
                  setStage(i);
                }}
              >
                <span>0{i + 1}</span>
                {title}
                <ChevronDown size={20} />
              </button>
              <p id={"chapter-" + i} hidden={collapsed || stage !== i}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// An illustrative calculation. The user can inspect each input to the margin.
const inputs = [
  [
    "Sales",
    "£5,000",
    "Orders for the same quantity of produce totalled £5,000 in both weeks.",
  ],
  [
    "Purchases",
    "−£3,800",
    "The supplier charged £3,800 this week, up from £3,500 for the same quantity.",
  ],
  [
    "Credits",
    "−£200",
    "A hotel returned part of one batch. Check the £200 credit note against its delivery record.",
  ],
];
export function MarginStory({ detail = false }) {
  const [row, setRow] = useState(1);
  const item = byId["ai-business-os"];
  return (
    <section className="margin-story blockpad" id="margin">
      <div className="wrap spread">
        <div>
          <div className="eyebrow">AI Business OS · Future platform</div>
          <h2>Intelligence across your business.</h2>
          <p className="lead">
            {item.question} Sales held steady. Costs rose. A customer returned
            part of a delivery. We’re exploring how a manager could trace the
            change back to individual records.
          </p>
          {detail ? (
            <p>Choose a record to see how it affects this example.</p>
          ) : (
            <Action to={item.path}>Explore AI Business OS</Action>
          )}
        </div>
        <div className="margin-panel">
          <div className="instrument-title">Illustration · Sample data</div>
          <div className="balance">
            <div>
              <small>Last week</small>
              <strong>£1,500</strong>
            </div>
            <ArrowRight />
            <div>
              <small>This week</small>
              <strong>£1,000</strong>
            </div>
          </div>
          <svg className="streams" viewBox="0 0 350 91" aria-hidden="true">
            {[5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82].map((y, i) => (
              <path
                key={y}
                pathLength="1"
                d={
                  "M0 " +
                  y +
                  " C135 " +
                  y +
                  " 205 " +
                  (26 + y / 1.5) +
                  " 350 " +
                  (26 + y / 1.5)
                }
                opacity={i % 3 === row ? 1 : 0.2}
              />
            ))}
          </svg>
          <div
            className="ledger"
            role="group"
            aria-label="Inspect sample records"
          >
            {inputs.map(([label, value], i) => (
              <button
                key={label}
                aria-pressed={row === i}
                onClick={() => setRow(i)}
              >
                {label}
                <b>{value}</b>
                {row === i && <Check size={14} />}
              </button>
            ))}
          </div>
          <p aria-live="polite">{inputs[row][2]}</p>
        </div>
      </div>
    </section>
  );
}
