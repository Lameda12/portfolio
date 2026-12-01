import { TimeAgo } from "@/components/TimeAgo";
import { getHomeData } from "@/lib/feed";
import { links } from "@/lib/site";

const items = [
  { label: "github", href: links.github },
  { label: "hugging face", href: links.huggingface },
  { label: "linkedin", href: links.linkedin },
  { label: "x", href: links.x },
  { label: "email", href: links.email },
  { label: "rss", href: "/blog/rss.xml" },
];

export async function Footer() {
  const { updatedAt, sources } = await getHomeData();
  const from = [sources.github && "github", sources.hf && "hugging face"].filter(Boolean).join(" + ");
  return (
    <footer className="footer">
      <ul>
        {items.map((l) => (
          <li key={l.label}>
            <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mono">
        {updatedAt ? (
          <>
            updated <TimeAgo iso={updatedAt} at={Date.parse(updatedAt)} /> from {from}. refreshes every 6 hours.
          </>
        ) : (
          "live data unavailable right now; showing hand-written facts only."
        )}
      </p>
    </footer>
  );
}
