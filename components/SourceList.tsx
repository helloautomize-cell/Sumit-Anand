import HIcon from "@/components/AnswerIcons";
import { Md } from "@/components/BlogMd";
import { sourceText } from "@/lib/sources";

/** Numbered source list. Every entry is an anchor target for the small numbers in the text. */
export default function SourceList({ list }: { list: string[] }) {
  if (!list.length) return null;
  return (
    <div className="src">
      <h2 className="src-h" id="sources"><HIcon name="book" size={28} blob={false} />Sources</h2>
      <ol className="src-l">
        {list.map((r, i) => <li key={r} id={`src-${i + 1}`}><span><Md s={sourceText(r)} /></span></li>)}
      </ol>
    </div>
  );
}
