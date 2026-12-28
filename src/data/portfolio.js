// This is the only public naming decision needed for the hotel build.
const hotelName = "KeyOS";

export const products = [
  {
    id: "cargoos",
    headline: "From booking to payment.",
    demo: "shipment-tracking",
    demoLabel: "Try shipment tracking",
    name: "CargoOS",
    image: "cargo",
    industry: "Logistics",
    audience: "Freight forwarders and cargo teams",
    maturity: "Developed build",
    use: "Bookings and shipment status",
    intent: "walkthrough",
    cta: "Request a walkthrough",
    question: "What happened between booking and payment?",
    description:
      "Follow a shipment from the agreed rate and pickup through to its receipt and customer statement.",
    example:
      "A customer queries a charge after collection. Start with the original booking and follow the consignment into accounts.",
    steps: [
      [
        "Agree the rate",
        "Check the rate card and record the booking against the customer.",
      ],
      [
        "Follow the pickup",
        "Schedule collection and check shipment status when the customer asks for an update.",
      ],
      [
        "Trace the charge",
        "Compare the receipt with the entry on the customer statement.",
      ],
    ],
    next: "Bring a typical shipment and a rate question to a walkthrough of the build.",
    related: ["vision", "maritime"],
  },
  {
    id: "produceos",
    headline: "From arrival to shelf life.",
    demo: "workflow",
    demoLabel: "Follow a batch",
    name: "ProduceOS",
    image: "produce",
    industry: "Fresh produce",
    audience: "Fresh food wholesalers and distributors",
    maturity: "Built and ready for deployment",
    use: "Batch tracking and shelf life",
    intent: "deployment",
    cta: "Discuss deployment",
    question: "Which batch needs to move first?",
    description:
      "Track batches, stock levels and remaining shelf life so the warehouse team can pick the right produce for each order.",
    example:
      "Two deliveries of tomatoes share a shelf. A hotel needs fresh stock tomorrow and the oldest batch has a shorter selling window.",
    steps: [
      [
        "Identify the batches",
        "Separate the two arrivals by batch so each has its own stock count.",
      ],
      [
        "Compare shelf life",
        "Check the remaining life of each batch against the hotel’s requirements.",
      ],
      [
        "Plan the pick",
        "Choose the earliest suitable batch and check how much stock will remain for other orders.",
      ],
    ],
    next: "Tell us how you label batches and where your team checks shelf life. We’ll discuss what deployment would involve.",
    related: ["vision", "ai-business-os"],
  },
  {
    id: "keyos",
    headline: "A guide for every guest.",
    demo: "workflow",
    demoLabel: "Explore the guest journey",
    name: hotelName,
    image: "hotel",
    industry: "Hospitality",
    audience: "Hotel operators and guest services teams",
    maturity: "Expanded experience ready for development",
    use: "Guest directions and services",
    intent: "pilot",
    cta: "Become a hotel pilot partner",
    question: "Can guests find their way after check-in?",
    description:
      "An earlier hospitality build is the starting point for planned guest directions and access to hotel services.",
    example:
      "A guest wants to find the restaurant from reception. Here’s how a hotel pilot could work.",
    steps: [
      [
        "Tap or scan",
        "A compatible NFC key sleeve would open the guide. A printed QR code would offer another way in.",
      ],
      [
        "Choose a destination",
        "Guests could select directions to rooms or amenities from a known starting point, without live location tracking.",
      ],
      [
        "Reach guest services",
        "The same guide could show how to contact reception or request assistance.",
      ],
    ],
    next: "Choose one journey through your property and discuss how your front desk could introduce it to guests.",
    related: ["produceos", "ai-business-os"],
  },
  {
    id: "maritime",
    headline: "Maintenance meets the sailing schedule.",
    demo: "workflow",
    demoLabel: "Follow a repair",
    name: "Maritime",
    image: "maritime",
    industry: "Shipping",
    audience: "Fleet managers and vessel operators",
    maturity: "In discovery",
    use: "Vessel operations and repairs",
    intent: "fleet",
    cta: "Discuss your fleet",
    question: "Will a repair affect the next sailing?",
    description:
      "We’re exploring how operators could plan bookings, vessel operations, maintenance and repairs against the same schedule.",
    example:
      "A crew reports a pump fault before the next booking. A proposed repair workflow would keep the shore team informed.",
    steps: [
      [
        "Raise a request",
        "The crew would record the fault, the vessel and the next planned sailing.",
      ],
      [
        "Approve a repair window",
        "A manager could check the booking schedule and approve a suitable maintenance slot.",
      ],
      [
        "Confirm completion",
        "An engineer would record the work and pass it to operations for a return-to-service decision.",
      ],
    ],
    next: "Walk us through your last repair request, who approved it and when the crew heard back.",
    related: ["cargoos", "ai-business-os"],
  },
].map((item) => ({ ...item, path: "/products/" + item.id }));

export const technology = [
  {
    id: "vision",
    headline: "See what actually moved.",
    demo: "reconciliation",
    demoLabel: "Try the simulation",
    name: "Vision",
    image: "vision",
    audience: "Receiving and dispatch teams",
    maturity: "Planned technology",
    use: "Physical stock and ERP records",
    intent: "pilot",
    cta: "Discuss a Vision pilot",
    question: "Do the goods match the paperwork?",
    description:
      "We’re developing machine vision to help teams compare goods moving in and out with ERP stock records, invoices and dispatch notes.",
    example:
      "A proposed review could pair a delivery image with the invoice line it calls into question. The illustration shows a separate, simulated example.",
    steps: [
      [
        "Observe the handover",
        "A camera at a receiving bay could provide a count and evidence of visible damage for inspection.",
      ],
      [
        "Compare the records",
        "A proposed ERP connection would match the observation to the stock movement and the invoice or dispatch note.",
      ],
      [
        "Ask for approval",
        "A reviewer could inspect the image, request a recount and approve any stock or financial adjustment.",
      ],
    ],
    next: "Pick one handover where an incorrect count can lead to a disputed invoice.",
    related: ["produceos", "cargoos"],
  },
  {
    id: "ai-business-os",
    headline: "The records behind the numbers.",
    demo: "margin",
    demoLabel: "Trace a margin change",
    name: "AI Business OS",
    image: "business-os",
    audience: "Operations and finance leaders",
    maturity: "Future platform",
    use: "Questions across departments",
    intent: "use-case",
    cta: "Discuss a use case",
    question: "Why did our margin fall this week?",
    description:
      "We’re exploring a way for managers to ask one question across operations, sales, inventory and finance, then check the records behind the answer.",
    example:
      "Sales are steady, but the margin on fresh produce has slipped. Here’s how a manager could investigate.",
    steps: [
      [
        "Compare the weeks",
        "The proposed platform would bring sales and purchase costs together for the same products and dates.",
      ],
      [
        "Inspect the returns",
        "A manager could check credit notes and returned batches to see whether higher costs explain the whole change.",
      ],
      [
        "Choose a response",
        "With the records in front of them, the manager could question supplier pricing or investigate a handling issue.",
      ],
    ],
    next: "Which question takes several departments to answer today?",
    related: ["vision", "produceos"],
  },
].map((item) => ({ ...item, path: "/technology/" + item.id }));

export const services = [
  [
    "ai-enablement",
    "AI Enablement",
    "ai-enablement",
    "Customer operations",
    "An order arrives by email. We can design an AI-assisted check that extracts the quantities and asks a person to verify unclear lines before entry.",
  ],
  [
    "structuring",
    "Business Structuring",
    "advisory",
    "Operations leaders",
    "When sales hands a quote to dispatch, who owns the next step? We define roles, handovers and standard operating procedures (SOPs) for the people involved.",
  ],
  [
    "transformation",
    "Digital Transformation",
    "business-os",
    "Commercial teams",
    "Connect CRM records, quotations and follow-ups so a salesperson can see which enquiries still need a reply.",
  ],
  [
    "engineering",
    "Enterprise Software Engineering",
    "cargo",
    "Business systems teams",
    "We build bespoke software, reporting and automation around your operation, from an approval queue to a weekly view of outstanding orders.",
  ],
].map(([id, name, image, audience, description]) => ({
  id,
  name,
  image,
  audience,
  description,
  path: "/solutions#" + id,
  maturity: "Service",
  intent: "review",
  cta: "Request a workflow review",
}));

export const portfolio = [...products, ...technology];
const subjects = [
  ...portfolio,
  ...services,
  {
    id: "workflow",
    name: "Workflow review",
    intent: "review",
    cta: "Request a workflow review",
  },
  {
    id: "company",
    name: "Ourion",
    intent: "partnership",
    cta: "Discuss a partnership",
  },
];
export const byId = Object.fromEntries(subjects.map((item) => [item.id, item]));
export const enquiry = (item) =>
  "/contact?product=" + item.id + "&intent=" + item.intent;
export function resolveSubject(params) {
  return subjects.find(
    (item) =>
      item.id === params.get("product") && item.intent === params.get("intent"),
  );
}
