import { acc } from "@/components/Acc";
import VideoCard from "@/components/Video";
import { pageVideos, pick, ratio, type Video } from "@/lib/videos";
import { graph, jsonLd, videoNodes } from "@/lib/schema";
import { site } from "@/lib/site";

const channel = site.social[1].href;

function VideoLd({ vs }: { vs: Video[] }) {
  const nodes = videoNodes(vs);
  return nodes.length ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph(nodes)) }} /> : null;
}

/** Full-width band for treatment, condition and hub pages. Cards share one height, whatever their shape. */
export default function VideoRow({ slug, tone = "" }: { slug: string; tone?: string }) {
  const row = pageVideos[slug];
  if (!row) return null;
  const vs = pick(row.ids);
  const side = vs.reduce((n, v) => n + ratio(v), 0) < 2;
  return (
    <section className={`sec vr ${tone} ${side ? "vr-side" : ""}`} id="watch" aria-labelledby="watch-h">
      <VideoLd vs={vs} />
      <div className="wrap vr-in">
        <div className="vr-head" data-reveal>
          <h2 className="h2" id="watch-h">{acc(row.head)}</h2>
          <p>{vs.length > 1 ? "Short videos" : "A short video"} by Dr. Sumit Anand. Nothing plays until you press play. <a className="an-link" href={channel} target="_blank" rel="noopener">More on YouTube</a></p>
        </div>
        <ul className="vr-l">
          {vs.map((v, i) => (
            <li key={v.id} data-reveal style={{ ["--r" as string]: ratio(v), transitionDelay: `${i * 90}ms` }}><VideoCard v={v} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Single video inside an article or answer. */
export function VideoInline({ slug }: { slug: string }) {
  const v = pageVideos[slug] && pick(pageVideos[slug].ids)[0];
  if (!v) return null;
  return (
    <figure className={`vi vi-${v.kind} ${v.kind === "long" ? "bp-wide-s" : ""}`} data-reveal>
      <VideoLd vs={[v]} />
      <VideoCard v={v} />
      <figcaption>Dr. Sumit Anand on video.{v.lang ? ` In ${v.lang}.` : ""}</figcaption>
    </figure>
  );
}
