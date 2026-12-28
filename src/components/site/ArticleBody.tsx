import { Fragment, type ReactNode } from "react";

/** **bold** and *italic* inside a line of article text. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/**
 * Article text. Each entry is a paragraph, unless it starts with "## " (a
 * heading), "- " (a bullet list) or "1. " (a numbered list), one item per line.
 */
export default function ArticleBody({ content }: { content: string[] }) {
  const firstParagraph = content.findIndex((c) => !/^(## |- |1\. )/.test(c));
  return (
    <>
      {content.map((entry, i) => {
        if (entry.startsWith("## ")) {
          return (
            <h2 key={i} className="pt-3 font-display text-[1.45rem] font-semibold leading-tight text-foreground sm:pt-5 sm:text-[1.9rem]">
              {inline(entry.slice(3))}
            </h2>
          );
        }
        if (entry.startsWith("- ")) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-gold-ink">
              {entry.split("\n").map((item) => <li key={item}>{inline(item.replace(/^- /, ""))}</li>)}
            </ul>
          );
        }
        if (entry.startsWith("1. ")) {
          return (
            <ol key={i} className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-gold-ink">
              {entry.split("\n").map((item) => <li key={item}>{inline(item.replace(/^\d+\. /, ""))}</li>)}
            </ol>
          );
        }
        return <p key={i} className={i === firstParagraph ? "drop-cap" : undefined}>{inline(entry)}</p>;
      })}
    </>
  );
}
