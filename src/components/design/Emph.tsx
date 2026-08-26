import React from "react";

/**
 * Numbers and units — 10BT, 66%, 37,860+, 850ms, 500+, 2.41, 1,300.
 * The lookbehind stops it matching digits inside words, so "S3" and
 * "v2" keep their letter. Capture-free so it can sit in a larger alternation.
 */
const NUMBER = String.raw`(?<![\w])\d[\d,]*(?:\.\d+)?\s*(?:%|\+|[kB]\w*|ms|s|GB|MB)?`;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Bolds numbers and any given keywords inside a string.
 * Used to make metrics and named techniques stand out in prose without
 * hand-marking every value.
 */
const Emph = ({ text, terms = [] }: { text: string; terms?: string[] }) => {
  const alternation = [NUMBER, ...terms.map(escapeRe)].join("|");
  const parts = text.split(new RegExp(`(${alternation})`, "g"));

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-neutral-900">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

export default Emph;
