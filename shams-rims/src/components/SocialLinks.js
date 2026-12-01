import { socials } from "../data/site";

export default function SocialLinks({ className = "" }) {
  if (!socials.length) return null;
  return (
    <div className={`socials${className ? ` ${className}` : ""}`}>
      {socials.map((s) => (
        <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
          <i className={`fa-brands ${s.icon}`} aria-hidden="true"></i>
        </a>
      ))}
    </div>
  );
}
