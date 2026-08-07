import { CONTACT_EMAIL, PRIMARY_CTA_LABEL, WHATSAPP_LINK } from "./content";

const mail = (subject) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

/** Legacy single-page section copy — retained for unused section components */
export const sectionCopy = {
  solutions: {
    label: "Solutions",
    title: "Business solutions built around how you actually work.",
    description:
      "We connect workflows, operations, customer management, finance and reporting so your team can work with less friction and greater visibility.",
    primaryCta: "Explore Our Solutions",
    primaryHref: "#solutions",
    secondaryCta: "Discuss a Project",
    secondaryHref: mail("Project discussion"),
  },
  process: {
    label: "Process",
    title: "We build the systems behind growing businesses.",
    description:
      "We review your workflows, design the right solution, build the system, and support it as your business grows.",
    primaryCta: "See Our Process",
    primaryHref: "#process",
    secondaryCta: PRIMARY_CTA_LABEL,
    secondaryHref: WHATSAPP_LINK,
  },
  logistics: {
    label: "What We Build",
    title: "Clear logistics operations from booking to delivery.",
    description:
      "A logistics operations concept for cargo and freight teams to manage shipments, AWB, QR tracking, customer updates, warehouse workflows, delivery status and reports from one system.",
    primaryCta: "Discuss a similar logistics problem",
    primaryHref: mail("Logistics platform discussion"),
    secondaryCta: "View Features",
    secondaryHref: "#logistics-features",
  },
  projects: {
    label: "Selected Work",
    title: "Selected work, shown honestly.",
    description:
      "Scope-based examples of systems Ourion designs and builds, labelled by concept or in-development status.",
    primaryCta: "View selected work",
    primaryHref: "#projects",
    secondaryCta: "Start Your Project",
    secondaryHref: WHATSAPP_LINK,
  },
  contact: {
    label: "Contact",
    title: "Let’s find the friction in your business.",
    description:
      "Tell us what is slowing your team down, which tools you currently use and what you want to improve.",
    primaryCta: PRIMARY_CTA_LABEL,
    primaryHref: WHATSAPP_LINK,
    secondaryCta: "WhatsApp Ourion",
    secondaryHref: WHATSAPP_LINK,
  },
};
