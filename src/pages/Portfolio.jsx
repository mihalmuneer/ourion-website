import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products, technology, byId, enquiry } from "../data/portfolio";
import {
  Action,
  Intro,
  Story,
  Steps,
  Invitation,
  Directory,
} from "../components/ui/Editorial";
import {
  FieldPhoto,
  OperationStory,
  MarginStory,
} from "../components/OperationStory";
import LogisticsDashboard from "../components/ui/LogisticsDashboard";
import DeliveryStudy from "../components/DeliveryStudy";
import VisionDemo from "../components/VisionDemo";
import { MARKETS_SERVED } from "../data/brand";

function ProductStrip({ items, current }) {
  return (
    <nav className="product-strip" aria-label="Browse related products">
      {items.map((product) => (
        <Link
          key={product.id}
          to={product.path}
          aria-current={current === product.id ? "page" : undefined}
        >
          <img
            src={"/art/" + product.image + "-480.webp"}
            width="80"
            height="64"
            alt=""
          />
          {product.name}
        </Link>
      ))}
    </nav>
  );
}
export function ProductsPage() {
  return (
    <>
      <Intro label="Products" title="Industry operating systems.">
        From freight bookings to fresh stock, explore what’s built and where you
        can help shape our next products.
      </Intro>
      <div className="wrap pb-16">
        <h2 className="inventory-heading">Developed products</h2>
        <div className="sectors">
          {[byId.produceos, byId.cargoos].map((item) => (
            <Link className="sector" key={item.id} to={item.path} id={item.id}>
              <FieldPhoto item={item} priority />
              <h3>{item.name}</h3>
              <p>{item.maturity}</p>
              <span className="sector-link">
                Explore {item.name}
                <ArrowUpRight size={19} />
              </span>
            </Link>
          ))}
        </div>
        <h2 className="inventory-heading">Development &amp; research</h2>
        <Directory items={[byId.keyos, byId.maritime, ...technology]} />
      </div>
      <section className="wrap demo-links">
        <h2>Try a workflow.</h2>
        <Action variant="textlink" to="/products/cargoos#shipment-tracking">
          Trace a shipment
        </Action>
        <Action variant="textlink" to="/solutions#engineering">
          Follow a quotation
        </Action>
        <Action variant="textlink" to="/technology/vision#reconciliation">
          Check a delivery
        </Action>
      </section>
      <Invitation />
    </>
  );
}
export function TechnologyPage() {
  return (
    <>
      <DeliveryStudy />
      {technology.map((item, i) => (
        <Story key={item.id} item={item} reverse={i % 2} />
      ))}
      <Invitation heading="What would you like to check against your records?" />
    </>
  );
}
export function DetailPage({ item }) {
  return (
    <>
      <ProductStrip
        items={item.industry ? products : technology}
        current={item.id}
      />
      {item.industry ? (
        <section className="story photo-story night" id={item.id}>
          <FieldPhoto item={item} priority />
          <div className="wrap">
            <div className="eyebrow">{item.industry}</div>
            <h1>Ourion {item.name}</h1>
            <p className="status">{item.maturity}</p>
            <p className="lead">{item.description}</p>
            <div className="actions">
              <Action variant="white" to={enquiry(item)}>
                {item.cta}
              </Action>
              <Action variant="textlink" to={item.path + "#" + item.demo}>
                {item.demoLabel}
              </Action>
            </div>
          </div>
        </section>
      ) : (
        <Story detail item={item} priority />
      )}
      {item.industry && <OperationStory key={item.id} item={item} />}
      {item.id === "cargoos" && (
        <section id="shipment-tracking" className="night">
          <div className="wrap spread work">
            <div>
              <div className="eyebrow">CargoOS · Illustrative workflow</div>
              <h2>Trace a shipment.</h2>
              <p className="lead">
                Search by city or air waybill. Open a shipment to see where it
                was last handled and what the team needs to do next.
              </p>
              <p>
                These records use sample data. The CargoOS build covers
                bookings, rate cards, pickups, shipment status, receipts and
                customer statements.
              </p>
            </div>
            <LogisticsDashboard />
          </div>
        </section>
      )}
      {item.id === "ai-business-os" && <MarginStory detail />}
      {item.id === "vision" && (
        <>
          <VisionDemo detail />
          <section className="wrap workflow blockpad">
            <div className="eyebrow">Proposed workflow</div>
            <h2>{item.question}</h2>
            <p className="lead">{item.example}</p>
            <Steps steps={item.steps} />
          </section>
        </>
      )}
      <section className="wrap related">
        <h2>Related offerings</h2>
        <Directory items={item.related.map((id) => byId[id])} />
      </section>
      <Invitation item={item} />
    </>
  );
}
export function IndustriesPage() {
  return (
    <>
      <div className="wrap industries">
        <Intro label="Industries" title="The industries we serve.">
          See what’s available today and where we’re looking for development
          partners.
        </Intro>
        <div className="sectors">
          {products.map((item, i) => (
            <Link
              className="sector"
              key={item.id}
              to={item.path}
              id={item.industry.toLowerCase().replace(" ", "-")}
            >
              <h2>{item.industry}</h2>
              <p>
                {item.use} · {item.maturity}
              </p>
              <FieldPhoto item={item} priority={i < 2} />
              <div className="sector-link">
                Explore {item.name} <ArrowUpRight size={19} />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Invitation />
    </>
  );
}
export function CompanyPage() {
  return (
    <>
      <div className="company night">
        <Intro
          label="Ourion Ltd · United Kingdom"
          title="Software for the physical economy."
        >
          Ourion is a UK technology company. We build industry software and
          develop AI for the people who handle shipments, manage stock and
          welcome guests.
        </Intro>
      </div>
      <section className="wrap blockpad">
        <div className="service-row">
          <h2>What we’ve built</h2>
          <div>
            <p>
              ProduceOS is ready for deployment. It tracks batches, stock levels
              and shelf life. Our CargoOS build covers freight bookings through
              to customer statements.
            </p>
            <Action variant="textlink" to="/products">
              Explore the products
            </Action>
          </div>
        </div>
        <div className="service-row">
          <h2>Our direction</h2>
          <div>
            <p>
              A short delivery affects the warehouse, the customer and the
              accounts team. Our ambition is to help them work from the same
              evidence. Ourion Vision would compare physical goods with business
              records. AI Business OS would help managers trace the financial
              impact.
            </p>
            <Action variant="textlink" to="/technology">
              Follow a sample delivery
            </Action>
          </div>
        </div>
        <div className="service-row">
          <h2>Working with Ourion</h2>
          <div>
            <p>
              Our services team helps businesses define responsibilities,
              introduce automation and build software around real processes.
              Those conversations also inform our product direction.
            </p>
            <Action variant="textlink" to="/solutions#engineering">
              Explore enterprise software engineering
            </Action>
          </div>
        </div>
        <div className="service-row">
          <h2>Markets supported</h2>
          <div>
            <p>{MARKETS_SERVED.join(" · ")}</p>
            <Link className="inline-link" to="/industries">
              Explore industries →
            </Link>
          </div>
        </div>
      </section>
      <Invitation item={byId.company} heading="Have a partnership in mind?" />
    </>
  );
}
