import { Fragment } from "react";
import { renderMarkdown } from "@/lib/markdown";

function Inline({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\)|\x60[^\x60]+\x60)/g).map((part, index) => {
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    // External links (https://…) and links within this site (/path#anchor).
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    return link[2].startsWith("/")
      ? <a key={index} href={link[2]}>{link[1]}</a>
      : <a key={index} href={link[2]} rel="noopener noreferrer">{link[1]}</a>;
  })}</>;
}

function MarkdownTable({ text }: { text: string }) {
  const cells = (row: string) => row.replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
  const [head, rule, ...body] = text.split("\n");
  const align = cells(rule).map(cell => cell.endsWith(":") ? (cell.startsWith(":") ? "center" : "right") : undefined);
  return <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
    <table>
      <thead><tr>{cells(head).map((cell, i) => <th key={i} scope="col" style={{ textAlign: align[i] }}><Inline text={cell} /></th>)}</tr></thead>
      <tbody>{body.map((row, r) => <tr key={r}>{cells(row).map((cell, i) => <td key={i} style={{ textAlign: align[i] }}><Inline text={cell} /></td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function articleBlocks(body: string) {
  const used = new Set<string>();
  return renderMarkdown(body).map(block => {
    if (block.type !== 'h2' && block.type !== 'h3') return { ...block, id: undefined, label: undefined };
    const label = block.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[\x60*_]/g, '');
    const slug = label.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
    const prefix = `section-${slug || 'heading'}`;
    let id = prefix;
    for (let suffix = 2; used.has(id); suffix++) id = `${prefix}-${suffix}`;
    used.add(id);
    return { ...block, id, label };
  });
}

function Steps({ text }: { text: string }) {
  const [title, ...lines] = text.split("\n");
  const note = lines.find(line => line.startsWith("note:"))?.replace(/^note:\s*/, "");
  const steps = lines.filter(line => !line.startsWith("note:")).map(line => line.split("|").map(part => part.trim()));
  return <figure className="steps-figure">
    {title && <figcaption>{title}</figcaption>}
    <ol>{steps.map(([label, detail], index) => <li key={index}><strong>{label}</strong>{detail && <span>{detail}</span>}</li>)}</ol>
    {note && <p>{note}</p>}
  </figure>;
}

export function Markdown({ blocks }: { blocks: ReturnType<typeof articleBlocks> }) {
  return <>{blocks.map((block, index) => {
    const text = <Inline text={block.text} />;
    if (block.type === "hr") return <hr key={index} />;
    if (block.type === "table") return <MarkdownTable key={index} text={block.text} />;
    if (block.type === "h2") return <h2 key={index} id={block.id}>{text}</h2>;
    if (block.type === "h3") return <h3 key={index} id={block.id}>{text}</h3>;
    if (block.type === "quote") return <blockquote key={index}>{text}</blockquote>;
    if (block.type === "verse") return <div className="verse-block" key={index}>{block.text}</div>;
    if (block.type === "steps") return <Steps key={index} text={block.text} />;
    if (block.type === "answer") {
      const [label, ...lines] = block.text.split("\n");
      return <details className="answer-reveal" key={index}>
        <summary>Show {(label || "answer").toLowerCase()}</summary>
        {lines.map((line, lineIndex) => <p key={lineIndex}><Inline text={line} /></p>)}
      </details>;
    }
    if (block.type === "ol" || block.type === "ul") {
      const items = block.text.split("\n").map((line, itemIndex) => <li key={itemIndex}><Inline text={line.replace(/^(?:\d+\.|[-*])\s+/, "")} /></li>);
      return block.type === "ol" ? <ol key={index} start={Number(block.text.match(/^\d+/)![0])}>{items}</ol> : <ul key={index}>{items}</ul>;
    }
    return <p key={index}>{text}</p>;
  })}</>;
}
