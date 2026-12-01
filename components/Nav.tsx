import Link from "next/link";
import { site } from "@/lib/site";

const items = [
  { href: "/#projects", label: "Projects" },
  { href: "/#writing", label: "Writing" },
  { href: "/#links", label: "Links" },
];

export function Nav() {
  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link href="/" className="brand">
          alamedin sabit
        </Link>
        <nav aria-label="Main">
          <ul>
            {items.map((i) => (
              <li key={i.label}>
                <a href={i.href}>{i.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-dark btn-sm" href={`mailto:${site.email}`}>
          Email me
        </a>
      </div>
    </header>
  );
}
