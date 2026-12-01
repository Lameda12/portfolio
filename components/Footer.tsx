import { TimeAgo } from "@/components/TimeAgo";
import { getHomeData } from "@/lib/data";

export async function Footer() {
  const { updatedAt, sources } = await getHomeData();
  const from = [sources.github && "github", sources.hf && "hugging face"].filter(Boolean).join(" + ");
  return (
    <footer className="footer frame">
      <p className="mono">
        {updatedAt ? (
          <>
            updated <TimeAgo iso={updatedAt} at={Date.parse(updatedAt)} /> from {from}
          </>
        ) : (
          "live data unavailable right now"
        )}
      </p>
      <p className="mono">
        <a href="/blog/rss.xml">rss</a> · built in halifax
      </p>
    </footer>
  );
}
