import { Link } from "react-router-dom";
import WheelGraphic from "../components/WheelGraphic";
import { useDocumentTitle } from "../utils/hooks";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <div className="not-found-code" aria-hidden="true">
          4<WheelGraphic className="not-found-wheel" spin caliper />4
        </div>
        <h1>Looks like a flat.</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary">
          Back to home <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </div>
    </section>
  );
}
