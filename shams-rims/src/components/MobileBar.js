import { Link } from "react-router-dom";
import { business } from "../data/site";

// Sticky call / text / quote bar for phones.
export default function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick contact">
      <a href={business.phoneHref}>
        <i className="fa-solid fa-phone" aria-hidden="true"></i>
        <span>Call</span>
      </a>
      <a href={business.smsHref}>
        <i className="fa-solid fa-comment-sms" aria-hidden="true"></i>
        <span>Text photos</span>
      </a>
      <Link to="/contact" className="is-primary">
        <i className="fa-solid fa-file-pen" aria-hidden="true"></i>
        <span>Free quote</span>
      </Link>
    </nav>
  );
}
