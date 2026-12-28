import { portfolio } from "./portfolio.js";
import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "./brand.js";

function page(path, title, description, image = "city") {
  return {
    path,
    title,
    description,
    image,
    share: "/share/" + (path.split("/").pop() || "ourion") + ".jpg",
  };
}
export const pageMeta = {
  home: page("/", DEFAULT_TITLE, DEFAULT_DESCRIPTION),
  products: page(
    "/products",
    "Industry operating systems | Ourion",
    "Explore Ourion software for freight, fresh produce, hotels and shipping. Try a sample shipment lookup and see each product’s availability.",
    "produce",
  ),
  technology: page(
    "/technology",
    "AI and machine vision | Ourion",
    "Follow a delivery from stock records to payment review. Explore Ourion’s plans for machine vision and AI across operations and finance.",
    "vision",
  ),
  solutions: page(
    "/solutions",
    "Enterprise services | Ourion",
    "Explore enterprise software engineering, AI enablement and business transformation. Try an example quotation from sales to dispatch.",
    "advisory",
  ),
  industries: page(
    "/industries",
    "Industries | Ourion",
    "Find the Ourion product for your team in freight logistics, fresh produce, hotel operations or shipping.",
    "maritime",
  ),
  company: page(
    "/company",
    "About Ourion | Enterprise technology for a world in motion",
    "Ourion is a UK enterprise technology company building industry operating systems and developing AI. Explore our mission, machine vision plans and partnerships.",
  ),
  contact: page(
    "/contact",
    "Talk to Ourion | Ourion",
    "Contact Ourion about a product walkthrough, deployment, pilot, technology partnership or workflow review.",
    "ai-enablement",
  ),
  privacy: page(
    "/privacy",
    "Privacy policy | Ourion",
    "Read how Ourion Ltd handles your enquiry, the services used to deliver it and how to request access or deletion.",
  ),
  ...Object.fromEntries(
    portfolio.map((item) => [
      item.id,
      page(
        item.path,
        "Ourion " + item.name + " | " + (item.industry || item.use),
        item.description + " " + item.maturity + ".",
        item.image,
      ),
    ]),
  ),
  notFound: {
    path: "/404",
    title: "Page not found | Ourion",
    description: "The page you requested could not be found.",
    robots: "noindex, follow",
  },
};
