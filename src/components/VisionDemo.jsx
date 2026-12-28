import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Minus, Plus, ChevronDown, RotateCcw } from "lucide-react";
import { byId, enquiry } from "../data/portfolio";
import { Action } from "./ui/Editorial";

// Coordinates are percentages of the uncropped 1672 × 941 illustration.
const detections = [
  [8.4, 48.7, 29.7, 32.6],
  [39.4, 46.9, 22.6, 24],
  [60.5, 44.4, 17.7, 19.7],
  [75.6, 42.5, 14.6, 16.3],
];
function Dock({ observed, receiving }) {
  const [replay, setReplay] = useState(0);
  const frame = useRef(null);
  const inView = useInView(frame, { once: true, amount: 0.25 });
  return (
    <figure ref={frame} className={"dock" + (inView ? " in-frame" : "")}>
      <div className="scan" key={[replay, observed, receiving].join("-")}>
        <img
          src="/art/dock-1200.webp"
          srcSet="/art/dock-720.webp 720w, /art/dock-1200.webp 1200w, /art/dock-1672.webp 1672w"
          sizes="(max-width:960px) 95vw, 56vw"
          loading="lazy"
          width="1672"
          height="941"
          alt="Illustration of the last four cartons passing through a loading bay"
        />
        <div className="scan-title">
          Simulated {receiving ? "receiving" : "dispatch"} bay
        </div>
        {detections.map(([x, y, w, h], i) => (
          <span
            className="detection"
            key={x}
            aria-hidden="true"
            style={{
              left: x + "%",
              top: y + "%",
              width: w + "%",
              height: h + "%",
              "--order": receiving ? i : 3 - i,
            }}
          >
            <b>{observed - 3 + (receiving ? i : 3 - i)}</b>
          </span>
        ))}
      </div>
      <figcaption>
        <span>Final four cartons · {observed} total</span>
        <button onClick={() => setReplay((v) => v + 1)}>
          <RotateCcw size={16} /> Replay scan
        </button>
      </figcaption>
    </figure>
  );
}
export default function VisionDemo({ detail = false }) {
  const [receiving, setReceiving] = useState(true);
  const [observed, setObserved] = useState(98);
  const [expanded, setExpanded] = useState(false);
  const difference = observed - 100;

  const doc = receiving ? "Invoice" : "Dispatch note";
  const action = receiving ? "received" : "loaded";
  const summary = difference
    ? Math.abs(difference) +
      (difference < 0 ? " short" : " extra") +
      " · review required"
    : "Matched";
  const advice = receiving
    ? difference < 0
      ? "Recount the delivery and query the shortage with the supplier before approving payment."
      : "Set the surplus aside and confirm the quantity with the supplier before booking in stock."
    : difference < 0
      ? "Check the staging area for missing cartons before releasing the vehicle."
      : "Check the order and remove any unallocated stock before dispatch.";
  return (
    <section className="night blockpad" id="reconciliation">
      <div className="wrap vision">
        <div className="vision-heading">
          <div>
            <div className="eyebrow">Ourion Vision · Planned technology</div>
            <h2>{detail ? "Check a delivery." : byId.vision.headline}</h2>
          </div>
          <p>
            {receiving
              ? "A hotel expects 100 cartons of fresh produce. How many reached the receiving bay?"
              : "A distributor is sending 100 cartons to a hotel. How many made it onto the vehicle?"}{" "}
            Change the count to check the paperwork. No live camera or stock
            records are used.
          </p>
        </div>
        <div className="simulation-grid">
          <Dock observed={observed} receiving={receiving} />
          <div className="simulator">
            <div className="micro">Interactive example · Simulated data</div>
            <div className="switcher" role="group" aria-label="Goods movement">
              {[true, false].map((mode) => (
                <button
                  key={String(mode)}
                  aria-pressed={receiving === mode}
                  onClick={() => setReceiving(mode)}
                >
                  {mode ? "Receiving" : "Dispatch"}
                </button>
              ))}
            </div>
            <div className="document-line">
              {receiving ? "Invoice · INV-042" : "Dispatch note · DN-042"}
              <span>Fresh produce</span>
            </div>
            <div className="counts">
              <div>
                <span>{doc}</span>
                <b>100</b>
              </div>
              <div>
                <span>Cartons {action}</span>
                <div
                  role="group"
                  aria-label="Observed count"
                  className="stepper"
                >
                  <button
                    aria-label="Decrease observed count"
                    disabled={observed === 98}
                    onClick={() => setObserved(observed - 1)}
                  >
                    <Minus size={18} />
                  </button>
                  <b>{observed}</b>
                  <button
                    aria-label="Increase observed count"
                    disabled={observed === 102}
                    onClick={() => setObserved(observed + 1)}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="presets">
              {[98, 100, 102].map((n) => (
                <button
                  key={n}
                  aria-label={"Set observed count to " + n}
                  aria-pressed={n === observed}
                  onClick={() => setObserved(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <div role="status" aria-atomic="true" className="outcome">
              <strong style={{ color: difference ? "#ffcd99" : "#8ce9d1" }}>
                {summary}
              </strong>
              <p>
                {observed} cartons {action} against 100 on the{" "}
                {doc.toLowerCase()}.{" "}
                {difference
                  ? "A person should check the handover."
                  : "No quantity exception to review."}
              </p>
            </div>
            <button
              className="review"
              aria-expanded={expanded}
              aria-controls="record"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded
                ? "Close record"
                : difference
                  ? "Review difference"
                  : "Review match"}
              <ChevronDown size={18} />
            </button>
            <div hidden={!expanded} id="record">
              <h3>Sample {difference ? "exception" : "match"} record</h3>
              <p>
                {doc} · {receiving ? "INV-042" : "DN-042"} · Fresh produce
              </p>
              <dl>
                <div>
                  <dt>Recorded</dt>
                  <dd>100</dd>
                </div>
                <div>
                  <dt>Observed</dt>
                  <dd>{observed}</dd>
                </div>
                <div>
                  <dt>Difference</dt>
                  <dd>
                    {difference > 0 ? "+" : ""}
                    {difference}
                  </dd>
                </div>
              </dl>
              <p>
                <b>Proposed action</b> ·{" "}
                {difference
                  ? advice
                  : "Confirm condition and identity before signing off the handover."}
              </p>
            </div>
          </div>
        </div>
        <div className="actions">
          <Action to={enquiry(byId.vision)}>{byId.vision.cta}</Action>
          {!detail && (
            <Action variant="textlink" to={byId.vision.path}>
              Explore Vision
            </Action>
          )}
        </div>
      </div>
    </section>
  );
}
