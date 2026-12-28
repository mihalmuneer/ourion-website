import DashboardMock from "../components/ui/DashboardMock";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { services, byId, enquiry } from "../data/portfolio";
import { processSteps } from "../data/process";
import {
  Action,
  Intro,
  Model,
  Steps,
  Invitation,
} from "../components/ui/Editorial";

function Process() {
  return (
    <section className="wrap process" id="process">
      <h2>How we work</h2>
      <Steps
        steps={processSteps.map((step) => [step.title, step.description])}
      />
    </section>
  );
}
export function ServiceOverview() {
  const [selected, setSelected] = useState(0);
  const current = services[selected ?? 0];
  return (
    <section className="wrap blockpad" id="solutions">
      <div className="eyebrow">Enterprise services</div>
      <div className="consult">
        <div>
          <h2>Build around the way your team works.</h2>
          <div className="service-list">
            {services.map((item, i) => (
              <div className="chapter" key={item.id}>
                <button
                  aria-expanded={selected === i}
                  aria-controls={"service-" + i}
                  onClick={() => setSelected(selected === i ? null : i)}
                >
                  {item.name}
                  <ChevronDown size={20} />
                </button>
                <div id={"service-" + i} hidden={selected !== i}>
                  <p>{item.description}</p>
                  <Action variant="textlink" to={item.path}>
                    Explore {item.name}
                  </Action>
                </div>
              </div>
            ))}
          </div>
          <Action to="/solutions">All services</Action>
        </div>
        <div className="consult-art" key={current.id}>
          <Model image={current.image} />
        </div>
      </div>
    </section>
  );
}
export default function SolutionsPage() {
  const transformation = byId.transformation;
  return (
    <>
      <Intro
        label="Enterprise services"
        title="Software and strategy for daily operations."
      >
        From a sales enquiry to the point of dispatch, we work with teams to
        find where information gets lost and build a better way to pass it on.
      </Intro>
      {services.slice(0, 2).map((item, i) => (
        <section id={item.id} key={item.id} className="canvas story">
          <div className={"wrap spread " + (i ? "reverse" : "")}>
            <div>
              <div className="eyebrow">{item.audience}</div>
              <h2>{item.name}</h2>
              <p className="lead">{item.description}</p>
              <Action to={enquiry(item)}>{item.cta}</Action>
            </div>
            <Model image={item.image} priority={!i} />
          </div>
        </section>
      ))}
      <div className="wrap blockpad">
        <section className="service-row" id={transformation.id}>
          <h2>{transformation.name}</h2>
          <div>
            <p>{transformation.description}</p>
            <Action variant="textlink" to={enquiry(transformation)}>
              {transformation.cta}
            </Action>
          </div>
        </section>
        <section className="service-row engineering" id="engineering">
          <div>
            <div className="eyebrow">Enterprise Software Engineering</div>
            <h2>From quotation to dispatch.</h2>
            <p className="lead">{byId.engineering.description}</p>
            <p>
              Try this sample handover. Confirm a quote, approve the order and
              see who takes responsibility at each stage.
            </p>
            <Action variant="textlink" to={enquiry(byId.engineering)}>
              {byId.engineering.cta}
            </Action>
          </div>
          <DashboardMock />
        </section>
        <Process />
      </div>
      <Invitation item={byId.workflow} />
    </>
  );
}
