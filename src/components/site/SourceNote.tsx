import { ArrowUpRight } from "lucide-react";
import type { Source } from "@/data/muri";
import { cn } from "@/lib/utils";

interface SourceNoteProps {
  source: Source;
  onDark?: boolean;
  className?: string;
}

/** Small "Source: …" line that links a statement to the public record behind it. */
const SourceNote = ({ source, onDark = false, className }: SourceNoteProps) => (
  <a
    href={source.url}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "inline-flex items-start gap-1 text-xs leading-snug underline-offset-4 hover:underline transition-colors",
      onDark ? "text-snow/60 hover:text-snow" : "text-muted-foreground hover:text-primary",
      className,
    )}
  >
    <span>Source: {source.label}</span>
    <ArrowUpRight className="h-3 w-3 mt-0.5 shrink-0" aria-hidden="true" />
  </a>
);

export default SourceNote;
