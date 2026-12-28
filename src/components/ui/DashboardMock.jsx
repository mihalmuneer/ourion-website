import { useState } from "react";
import { FileText } from "lucide-react";

const steps = [
  {
    name: "Quote",
    event: "Quotation sent",
    owner: "Sales",
    detail:
      "The quote is waiting for a reply. If the customer hasn’t responded by 15:00, sales will follow up.",
    next: "Confirm the order",
  },
  {
    name: "Order",
    event: "Customer accepted",
    owner: "Operations",
    detail:
      "Sales has confirmed the order. Operations checks stock and approves the invoice before the goods can be released.",
    next: "Approve for dispatch",
  },
  {
    name: "Dispatch",
    event: "Shipment booked",
    owner: "Logistics",
    detail:
      "The warehouse scan is on file. Logistics can now share the shipment reference and confirm the delivery window.",
    next: "Restart example",
  },
];

export default function DashboardMock() {
  const [index, setIndex] = useState(0);
  const current = steps[index];
  return (
    <section className="quote-demo" aria-label="Sample sales handover">
      <h3>
        <FileText size={23} /> Quotation 442
      </h3>
      <p>Interactive example · Sample data</p>
      <div className="quote-stages" role="group" aria-label="Order stage">
        {steps.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="quote-event" key={index}>
          <small>Owner · {current.owner}</small>
          <h4>{current.event}</h4>
          <p>{current.detail}</p>
        </div>
      </div>
      <button
        className="action"
        onClick={() => setIndex((index + 1) % steps.length)}
      >
        {current.next}
      </button>
    </section>
  );
}
