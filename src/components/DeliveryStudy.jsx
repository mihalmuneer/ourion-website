import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { byId } from "../data/portfolio";
import { Action } from "./ui/Editorial";

const stages = [
  {
    label: "Stock",
    product: byId.produceos,
    heading: "Start with the batch.",
    text: "A supplier sends 100 cartons of tomatoes to a hotel. A batch reference gives the team a way to trace that delivery back to its shelf life and stock record.",
  },
  {
    label: "Vision",
    product: byId.vision,
    heading: "Check the handover.",
    text: "A camera could count the cartons arriving at the hotel. The receiving team would compare that count with the invoice and investigate any gap.",
  },
  {
    label: "Finance",
    product: byId["ai-business-os"],
    heading: "Trace the cost.",
    text: "At £20 per carton, a small discrepancy can change what the hotel owes. A manager could review the invoice alongside the delivery record before approving payment.",
  },
];

// A 5 × 5 × 4 load, drawn back to front. Missing cartons are on the front edge.
const load = Array.from({ length: 100 }, (_, index) => {
  const row = Math.floor((index % 25) / 5);
  const col = index % 5;
  return {
    x: 250 + (col - row) * 43,
    y: 246 + (col + row) * 20 - Math.floor(index / 25) * 45,
  };
});
function Pallet({ step, count }) {
  const observed = step === 0 ? 100 : count;
  return (
    <svg className="pallet" viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <linearGradient id="surface" x2="1" y2="1">
          <stop stopColor="#d0eaff" />
          <stop offset="1" stopColor="#6898f6" />
        </linearGradient>
        <linearGradient id="side" x2=".5" y2="1">
          <stop stopColor="#2875da" />
          <stop offset="1" stopColor="#123778" />
        </linearGradient>
        <pattern
          id="lattice"
          width="86"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 20 43 0 86 20 43 40Z"
            fill="none"
            stroke="#5286e4"
            strokeWidth=".6"
          />
        </pattern>
        <g id="unit" stroke="#061e48" strokeWidth="1.6" strokeLinejoin="round">
          <path fill="url(#surface)" d="M0 0 42 19.5 0 39 -42 19.5Z" />
          <path fill="url(#side)" d="M0 39 42 19.5V63L0 83Z" />
          <path fill="#498fea" d="M0 39 -42 19.5V63L0 83Z" />
          <path
            stroke="#d9f3ff"
            strokeOpacity=".56"
            strokeWidth="4"
            fill="none"
            d="M-20 10 20 29v12"
          />
          <path fill="#c7e7ff" stroke="none" d="M-35 45l15 7v10l-15 -7Z" />
        </g>
      </defs>
      <path fill="url(#lattice)" d="M0 146h500v354H0Z" opacity=".34" />
      <path
        d="M28 312 250 210 472 312V335L250 442 28 335Z"
        fill="#163365"
        stroke="#bbd7ff"
      />
      <path
        d="M28 312 250 417 472 312 M250 417v25"
        stroke="#8acbff"
        fill="none"
      />
      {load.map(({ x, y }, i) =>
        i < observed ? (
          <use href="#unit" key={i} x={x} y={y} />
        ) : (
          <path
            key={i}
            stroke={step === 2 ? "#ffd996" : "#82f8ef"}
            strokeWidth="2.5"
            strokeDasharray="5 3"
            fill="#07152c80"
            transform={"translate(" + x + " " + y + ")"}
            d="M0 0 42 20V63L0 83 -42 63V20Z M-42 20 0 39 42 20 M0 39V83"
          />
        ),
      )}
      {step === 1 && (
        <path
          className="count-plane"
          d="M18 210 250 101 482 210 250 319Z"
          stroke="#92fff6"
          strokeWidth="2"
          fill="#9ffffc30"
        />
      )}
    </svg>
  );
}

export default function DeliveryStudy() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(98);
  const stage = stages[step];
  const gap = 100 - count;
  return (
    <section className="study night" id="delivery">
      <div className="wrap">
        <div className="eyebrow">Ourion technology · Concept demonstration</div>
        <h1>One delivery. Three perspectives.</h1>
        <p className="study-intro">
          Explore how industry software, machine vision and finance could work
          together. This example uses simulated records.
        </p>
        <div className="study-body">
          <div className="study-art">
            <Pallet step={step} count={count} />
            <div className="figure-key">
              Batch 042{" "}
              <span>{step === 0 ? "100 expected" : count + " observed"}</span>
            </div>
          </div>
          <div className="study-guide">
            <div
              className="study-tabs"
              role="group"
              aria-label="Delivery perspective"
            >
              {stages.map(({ label }, i) => (
                <button
                  key={label}
                  onClick={() => setStep(i)}
                  aria-pressed={step === i}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="study-text" aria-live="polite">
              <div key={step}>
                <h2>{stage.heading}</h2>
                <p>{stage.text}</p>
              </div>
            </div>
            <div className="study-counter">
              <div aria-live="polite">
                <small>
                  {
                    ["Invoice quantity", "Cartons received", "Value to review"][
                      step
                    ]
                  }
                </small>
                <strong>{[100, count, "£" + gap * 20][step]}</strong>
              </div>
              {step === 1 ? (
                <div className="study-adjust">
                  <button
                    aria-label="Remove one carton"
                    onClick={() => setCount(count - 1)}
                    disabled={count === 95}
                  >
                    <Minus />
                  </button>
                  <button
                    aria-label="Add one carton"
                    onClick={() => setCount(count + 1)}
                    disabled={count === 100}
                  >
                    <Plus />
                  </button>
                </div>
              ) : (
                <span>
                  {step === 0
                    ? "4 layers × 25"
                    : gap === 0
                      ? "Quantity matched"
                      : gap + " short × £20"}
                </span>
              )}
            </div>
            <p className="stage-context">
              {stage.product.name} · {stage.product.maturity}
            </p>
            <Action to={stage.product.path} variant="textlink">
              Explore {stage.product.name}
            </Action>
          </div>
        </div>
      </div>
    </section>
  );
}
