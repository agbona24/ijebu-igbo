import type { ReactNode } from "react";

/** Hyphenated names that should never be split across two lines in a heading. */
const NAMES = /(Ijebu-Igbo(?:'s|’s)?|Ijebu-Ode|Ijebu-North|Oke-Sopen(?:'s|’s)?|Oke-Agbo|Oke-Tako|Imope-Ijebu|Olori-Ilu)/;

/** Keep place names such as "Ijebu-Igbo" on one line. Anything but a plain string is returned unchanged. */
export function keepNames(node: ReactNode): ReactNode {
  if (typeof node !== "string" || !NAMES.test(node)) return node;
  return node.split(NAMES).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
