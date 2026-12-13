import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  to?: string;
  href?: string;
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}

/** Uppercase arrow link: internal routes use `to`, external sources use `href`. */
const TextLink = ({ to, href, children, onDark = false, className }: TextLinkProps) => {
  const classes = cn(
    "group inline-flex min-h-11 items-center gap-2 label-caps py-3 transition-colors duration-300",
    onDark ? "text-snow hover:text-sky" : "text-primary hover:text-foreground",
    className,
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
};

export default TextLink;
