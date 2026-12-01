import Link from "next/link";
import { links, site } from "@/lib/site";

const items = [
  { href: "/#ships", label: "ships" },
  { href: "/#models", label: "models" },
  { href: "/#writing", label: "writing" },
  { href: "/#work", label: "work" },
  { href: links.github, label: "github" },
  { href: links.email, label: "email" },
];

// Server component. The date is rendered at revalidation time in Halifax time.
export function Nav() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timeZone,
    month: "short",
    day: "numeric",
    year: "numeric",
  })
    .format(new Date())
    .toLowerCase();

  return (
    <header className="topbar">
      <nav aria-label="Main">
        <Link href="/" className="brand">
          alamedin sabit
        </Link>
        <ul>
          {items.map((i) => (
            <li key={i.label}>
              <a href={i.href} {...(i.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className="topbar-meta" suppressHydrationWarning>
        {today} · {site.location}
      </span>
    </header>
  );
}
