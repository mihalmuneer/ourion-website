import { useState } from "react";
import { ChevronDown, Package, Search } from "lucide-react";

const shipments = [
  {
    awb: "AWB-UK-9021",
    route: "Heathrow → Doha",
    stage: "Warehouse",
    update: "08:42 · Heathrow",
    note: "Eight cartons scanned into the warehouse. Check the load sheet before dispatch.",
  },
  {
    awb: "AWB-QA-4412",
    route: "Doha → Riyadh",
    stage: "In transit",
    update: "11:25 · Doha",
    note: "The consignment has left the depot. The next update is due at the receiving warehouse.",
  },
  {
    awb: "AWB-IN-7780",
    route: "Mumbai → Dubai",
    stage: "Delivered",
    update: "16:10 · Dubai",
    note: "Signed proof of delivery is on file. Match the receipt to the customer statement.",
  },
];

/** Local sample records, independent of any operational application. */
export default function LogisticsDashboard() {
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(shipments[0].awb);
  const matching = shipments.filter(({ awb, route }) =>
    (awb + " " + route).toLowerCase().includes(term.trim().toLowerCase()),
  );
  return (
    <section className="consignments" aria-label="Sample shipment lookup">
      <h3>
        <Package size={23} /> Shipment tracking
      </h3>
      <p>Interactive example · Sample data</p>
      <label>
        <Search size={18} />
        <input
          type="search"
          aria-label="Search sample shipments by air waybill or city"
          placeholder="Air waybill or city"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </label>
      <p role="status">
        {matching.length
          ? matching.length +
            (matching.length === 1 ? " shipment" : " shipments")
          : "No matches. Try Doha or 9021."}
      </p>
      {matching.map((row) => (
        <div key={row.awb}>
          <button
            aria-expanded={open === row.awb}
            aria-controls={row.awb}
            onClick={() => setOpen(open === row.awb ? "" : row.awb)}
          >
            <span>
              {row.awb}
              <small>{row.route}</small>
            </span>
            <span>{row.stage}</span>
            <ChevronDown size={18} />
          </button>
          <p id={row.awb} hidden={open !== row.awb}>
            <strong>{row.update}</strong> · {row.note}
          </p>
        </div>
      ))}
    </section>
  );
}
