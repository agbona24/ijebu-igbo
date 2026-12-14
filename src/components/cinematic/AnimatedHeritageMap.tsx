import { useId } from "react";
import { TOWNS } from "@/data/towns";
import { cn } from "@/lib/utils";

/**
 * An illustrative map of the seven towns: a hand-drawn region outline,
 * contour lines, and gold routes from Oke-Sopen (seat of the Orimolusi) to
 * each town. Positions are schematic, not surveyed; the map says so.
 *
 * Paths use pathLength="1", so any animation can draw them by tweening
 * stroke-dashoffset from 1 to 0. Class hooks: hm-outline, hm-contour,
 * hm-route, hm-town, hm-label.
 */

export const MAP_POINTS: Record<string, { x: number; y: number; anchor?: "start" | "end" }> = {
  "oke-sopen": { x: 330, y: 262 },
  ojowo: { x: 128, y: 276, anchor: "start" },
  japara: { x: 236, y: 146 },
  atikori: { x: 452, y: 150, anchor: "end" },
  "oke-agbo": { x: 486, y: 322, anchor: "end" },
  "imope-ijebu": { x: 392, y: 420, anchor: "end" },
  aparaki: { x: 214, y: 398 },
};

const OUTLINE =
  "M92 250 C 88 196 120 150 172 118 C 222 88 282 70 340 74 C 402 78 470 92 518 132 C 560 168 574 222 566 276 C 558 336 528 388 478 428 C 428 466 360 480 296 470 C 232 460 168 434 128 392 C 100 362 94 306 92 250 Z";

const CONTOURS = [
  "M140 250 C 140 200 176 160 226 140 C 276 120 352 118 410 132 C 470 148 512 196 516 252 C 520 318 482 372 420 398 C 358 424 268 420 210 392 C 162 368 140 304 140 250 Z",
  "M196 258 C 194 216 226 186 268 172 C 314 158 378 162 420 186 C 460 210 470 254 458 296 C 444 342 398 366 344 372 C 290 378 236 360 212 326 C 200 308 196 282 196 258 Z",
  "M252 262 C 252 236 272 216 302 208 C 334 200 372 206 394 226 C 414 246 414 282 396 304 C 376 326 340 334 306 328 C 274 322 252 296 252 262 Z",
];

const townKey = (slug: string) => slug.replace("/towns/", "");

function route(from: { x: number; y: number }, to: { x: number; y: number }) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  // Bow each route slightly to the side, like a road rather than a ruler line.
  const cx = mx - dy * 0.18;
  const cy = my + dx * 0.18;
  return `M${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
}

export default function AnimatedHeritageMap({
  className,
  interactive = false,
  active,
  onSelect,
  tone = "dark",
  showCaption = true,
}: {
  className?: string;
  interactive?: boolean;
  active?: string;
  onSelect?: (key: string) => void;
  tone?: "dark" | "light";
  showCaption?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const glowId = `hm-glow-${uid}`;
  const gridId = `hm-grid-${uid}`;
  const centre = MAP_POINTS["oke-sopen"];
  const ink = tone === "dark" ? "#F5F0E7" : "#1b2233";
  const gold = tone === "dark" ? "#D9B25A" : "#9C7420";

  return (
    <svg
      viewBox="0 0 640 520"
      className={cn("h-auto w-full overflow-visible", className)}
      role={interactive ? "group" : "img"}
      aria-label="Illustrative map of the seven towns of Ijebu-Igbo, with routes from Oke-Sopen to each town"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={gold} stopOpacity="0.55" />
          <stop offset="100%" stopColor={gold} stopOpacity="0" />
        </radialGradient>
        <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={ink} strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="40" y="30" width="580" height="470" fill={`url(#${gridId})`} className="hm-contour" opacity="0.9" />

      {/* Region outline and contours */}
      <path d={OUTLINE} pathLength={1} className="hm-outline" fill="none" stroke={ink} strokeOpacity="0.75" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={OUTLINE} fill={gold} fillOpacity="0.04" className="hm-contour" />
      {CONTOURS.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          className="hm-contour hm-contour-line"
          fill="none"
          stroke={ink}
          strokeOpacity={0.14 - i * 0.03}
          strokeWidth="1"
          strokeDasharray={i === 0 ? "3 5" : undefined}
        />
      ))}

      {/* Routes from the seat of the Orimolusi */}
      {TOWNS.filter((t) => townKey(t.slug) !== "oke-sopen").map((t) => {
        const p = MAP_POINTS[townKey(t.slug)];
        const on = active === townKey(t.slug);
        return (
          <path
            key={t.key}
            d={route(centre, p)}
            pathLength={1}
            className="hm-route"
            fill="none"
            stroke={gold}
            strokeOpacity={on ? 1 : 0.7}
            strokeWidth={on ? 2.2 : 1.3}
            strokeLinecap="round"
          />
        );
      })}

      {/* Towns */}
      {TOWNS.map((t) => {
        const key = townKey(t.slug);
        const p = MAP_POINTS[key];
        const seat = key === "oke-sopen";
        const on = active === key;
        const anchor = p.anchor ?? "middle";
        const lx = anchor === "start" ? p.x + 14 : anchor === "end" ? p.x - 14 : p.x;
        const ly = anchor === "middle" ? p.y - 20 : p.y - 4;
        return (
          <g
            key={t.key}
            className={cn("hm-town", interactive && "cursor-pointer focus:outline-none")}
            style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }}
            {...(interactive
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `${t.name}: ${t.oba.title}`,
                  "aria-pressed": on,
                  onClick: () => onSelect?.(key),
                  onMouseEnter: () => onSelect?.(key),
                  onFocus: () => onSelect?.(key),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect?.(key);
                    }
                  },
                }
              : {})}
          >
            <circle cx={p.x} cy={p.y} r={seat ? 38 : on ? 30 : 22} fill={`url(#${glowId})`} className="hm-glow" />
            {interactive && <circle cx={p.x} cy={p.y} r="22" fill="transparent" />}
            <circle cx={p.x} cy={p.y} r={seat ? 7 : 5} fill={on || seat ? gold : ink} stroke={gold} strokeWidth="1.5" />
            {seat && <circle cx={p.x} cy={p.y} r="13" fill="none" stroke={gold} strokeOpacity="0.8" strokeWidth="1" />}
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              className="hm-label"
              fill={on ? gold : ink}
              style={{ font: `500 ${seat ? 17 : 15}px 'Cormorant Garamond', Georgia, serif`, letterSpacing: "0.02em" }}
            >
              {t.name}
            </text>
            <text
              x={lx}
              y={ly + (anchor === "middle" ? -16 : 16)}
              textAnchor={anchor}
              className="hm-label"
              fill={gold}
              style={{ font: "600 9px Inter, system-ui, sans-serif", letterSpacing: "0.22em" }}
            >
              {seat ? "SEAT OF THE ORIMOLUSI" : t.numeral}
            </text>
          </g>
        );
      })}

      {/* Caption */}
      {showCaption && (
        <text x="620" y="508" textAnchor="end" className="hm-contour" fill={ink} fillOpacity="0.5" style={{ font: "500 9px Inter, system-ui, sans-serif", letterSpacing: "0.2em" }}>
          ILLUSTRATIVE MAP · NOT TO SCALE
        </text>
      )}
    </svg>
  );
}
