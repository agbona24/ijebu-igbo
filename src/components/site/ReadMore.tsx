import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Phones only: shows the start of a long block with a fade and a button that
 * opens the rest. From `sm` up the content is always shown in full.
 */
export default function ReadMore({
  children,
  label,
  className,
  tone = "background",
}: {
  children: ReactNode;
  /** Button text, e.g. "Read the full history" */
  label: string;
  /** Collapsed height on phones; override with a max-h-* class */
  className?: string;
  tone?: "background" | "royal";
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <div
        id={id}
        // Keyboard focus can land on something inside the clipped part: open it so it can be seen.
        onFocus={() => setOpen(true)}
        className={cn("relative", !open && cn("max-h-[26rem] overflow-hidden sm:max-h-none sm:overflow-visible", className))}
      >
        {children}
        {!open && (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent sm:hidden",
              tone === "royal" ? "from-royal" : "from-background",
            )}
          />
        )}
      </div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          aria-controls={id}
          className="btn-outline mt-4 w-full sm:hidden"
        >
          {label} <ChevronDown size={15} aria-hidden />
        </button>
      )}
    </div>
  );
}
