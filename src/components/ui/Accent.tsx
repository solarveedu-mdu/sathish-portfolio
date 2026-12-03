import { Fragment } from "react";

/** Renders "{words}" inside a string in the gold italic serif accent. */
export function Accent({ text }: { text: string }) {
  const parts = text.split(/(\{[^}]*\})/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("{") && part.endsWith("}") ? (
          <span key={i} className="accent pr-[0.06em]">
            {part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Strip accent markers for plain-text uses (alt text, metadata). */
export const plain = (text: string) => text.replace(/[{}]/g, "");
