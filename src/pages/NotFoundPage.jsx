import { Action, Intro } from "../components/ui/Editorial";
export default function NotFoundPage() {
  return (
    <div className="ivory blockpad">
      <Intro label="404 · Page not found" title="This page is not on the map.">
        Check the address or pick up from one of these pages.
      </Intro>
      <div className="wrap actions">
        <Action to="/">Back to home</Action>
        <Action variant="textlink" to="/products">
          Products
        </Action>
        <Action variant="textlink" to="/solutions">
          Services
        </Action>
        <Action variant="textlink" to="/contact">
          Contact
        </Action>
      </div>
    </div>
  );
}
