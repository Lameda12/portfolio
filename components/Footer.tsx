import { TimeAgo } from "@/components/TimeAgo";
import { getHomeData } from "@/lib/data";

export async function Footer() {
  const { updatedAt, sources } = await getHomeData();
  const from = [sources.github && "GitHub", sources.hf && "Hugging Face"].filter(Boolean).join(" + ");
  return (
    <footer className="footer">
      <p>
        {updatedAt ? (
          <>
            Updated <TimeAgo iso={updatedAt} at={Date.parse(updatedAt)} /> from {from}.
          </>
        ) : (
          "Live data unavailable right now."
        )}
      </p>
      <p>
        <a href="/blog/rss.xml">RSS</a>
      </p>
    </footer>
  );
}
