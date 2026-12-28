import { Link } from "react-router-dom";
import { portfolio } from "../../data/portfolio";
import { CONTACT_EMAIL, WHATSAPP_LINK_PROPS } from "../../data/content";
import { LOGO_NAV, COMPANY_LEGAL_NAME } from "../../data/brand";

export default function Footer() {
  return (
    <footer className="night">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Link to="/" aria-label="Ourion home">
              <img
                src={LOGO_NAV}
                width="620"
                height="150"
                loading="lazy"
                alt="Ourion"
              />
            </Link>
            <p>Make Business Flow.</p>
          </div>
          <div>
            <Link className="foothead" to="/products">
              Products &amp; AI
            </Link>
            {portfolio.map((item) => (
              <Link to={item.path} key={item.id}>
                {item.name}
              </Link>
            ))}
          </div>
          <div>
            <Link className="foothead" to="/company">
              Company
            </Link>
            <Link to="/technology">Technology</Link>
            <Link to="/solutions">Services</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/solutions#engineering">Software engineering</Link>
          </div>
          <div>
            <Link className="foothead" to="/contact">
              Talk to Ourion
            </Link>
            <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
            <a {...WHATSAPP_LINK_PROPS}>WhatsApp</a>
          </div>
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {COMPANY_LEGAL_NAME} · United Kingdom
          </span>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
