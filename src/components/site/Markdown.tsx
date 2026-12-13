import { Children, isValidElement, useEffect, useId, useRef, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Turns a heading into a URL fragment. Shared by the renderer and the table of contents. */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");

/** Level-two headings of a Markdown document, for the table of contents. */
export const extractHeadings = (markdown: string): { id: string; text: string }[] =>
  markdown
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.slice(3).trim())
    .map((text) => ({ id: slugify(text), text }));

const DataTable = ({ children }: { children: ReactNode }) => {
  const regionRef = useRef<HTMLDivElement>(null);
  const hintId = useId();
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    const update = () => setOverflowing(region.scrollWidth > region.clientWidth + 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(region);
    const table = region.querySelector("table");
    if (table) observer.observe(table);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="my-8">
      {overflowing && (
        <p id={hintId} className="mb-2 text-sm text-muted-foreground">
          Swipe or scroll horizontally to view all columns.
        </p>
      )}
      <div
        ref={regionRef}
        role="region"
        aria-label="Data table"
        aria-describedby={overflowing ? hintId : undefined}
        tabIndex={overflowing ? 0 : undefined}
        className="overflow-x-auto rounded-lg border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <table className="w-full min-w-[36rem] border-collapse text-sm break-words">{children}</table>
      </div>
    </div>
  );
};

interface MarkdownProps {
  children: string;
}

/** Long-form article renderer with the site's typography. Numeric links render as citations. */
const Markdown = ({ children }: MarkdownProps) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h2: ({ children: content }) => (
        <h2 id={slugify(textOf(content))} className="text-2xl sm:text-3xl font-light heading-tight text-foreground mt-14 mb-5 scroll-mt-24">
          {content}
        </h2>
      ),
      h3: ({ children: content }) => (
        <h3 className="text-lg sm:text-xl font-medium text-foreground mt-9 mb-3">{content}</h3>
      ),
      p: ({ children: content }) => <p className="my-5 leading-relaxed text-muted-foreground">{content}</p>,
      strong: ({ children: content }) => <strong className="font-medium text-foreground">{content}</strong>,
      ul: ({ children: content }) => <ul className="my-5 space-y-2.5 list-disc pl-5 marker:text-primary text-muted-foreground">{content}</ul>,
      ol: ({ children: content }) => (
        <ol className="my-5 space-y-2.5 list-decimal pl-5 marker:text-primary marker:font-medium text-muted-foreground">{content}</ol>
      ),
      li: ({ children: content }) => <li className="leading-relaxed pl-1">{content}</li>,
      blockquote: ({ children: content }) => (
        <blockquote className="my-8 border-l-2 border-primary bg-secondary/60 px-6 py-4 [&>p]:my-2 [&>p]:text-foreground">
          {content}
        </blockquote>
      ),
      a: ({ href, children: content }) => {
        const label = textOf(content);
        const isCitation = /^\d+$/.test(label);
        return isCitation ? (
          <sup className="ml-0.5">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
              aria-label={`Source ${label}`}
            >
              [{label}]
            </a>
          </sup>
        ) : (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors"
          >
            {content}
          </a>
        );
      },
      table: ({ children: content }) => <DataTable>{content}</DataTable>,
      thead: ({ children: content }) => <thead className="bg-secondary text-secondary-foreground">{content}</thead>,
      th: ({ children: content }) => (
        <th scope="col" className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide align-bottom">
          {content}
        </th>
      ),
      td: ({ children: content }) => (
        <td className="px-4 py-3 align-top border-t border-border text-muted-foreground leading-relaxed">{content}</td>
      ),
      hr: () => <hr className="my-12 border-border" />,
    }}
  >
    {children}
  </ReactMarkdown>
);

export default Markdown;
