import { ArrowRight } from "lucide-react";
import { company, conversionPaths, type ConversionPath } from "@/data/site";
import { cn } from "@/lib/utils";
import { Backdrop } from "@/components/site/Section";

interface ConversionButtonProps {
  path: ConversionPath;
  onDark?: boolean;
  className?: string;
}

/** A single audience-specific call to action. Opens a pre-filled e-mail request. */
export const ConversionButton = ({ path, onDark = false, className }: ConversionButtonProps) => (
  <a
    href={path.href}
    className={cn(
      "group inline-flex items-center justify-between gap-4 rounded-md px-5 py-4 text-left text-sm font-medium tracking-wide transition-all duration-300",
      onDark
        ? "bg-snow text-navy hover:bg-sky"
        : "bg-primary text-primary-foreground hover:bg-primary/90",
      className,
    )}
  >
    <span>{path.label}</span>
    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
  </a>
);

interface ConversionPathsProps {
  /** Show only one audience, e.g. on a sector page. */
  only?: ConversionPath["id"];
  title?: string;
  lead?: string;
}

/** Closing block with the two differentiated conversion paths. */
const ConversionPaths = ({
  only,
  title = "Two ways to start",
  lead = "Tell us which side of the table you sit on and we will respond with the material that fits.",
}: ConversionPathsProps) => {
  const paths = only ? conversionPaths.filter((p) => p.id === only) : conversionPaths;
  return (
    <section className="relative overflow-hidden bg-ocean text-snow py-16 sm:py-24" aria-label="Next steps">
      <Backdrop landmark="lavaux" opacityClass="opacity-20" fadeClass="bg-gradient-to-r from-ocean via-ocean/80 to-ocean/40" onDark />
      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <p className="label-caps text-sky mb-4">NEXT STEP</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">{title}</h2>
            <p className="mt-6 text-base sm:text-lg text-snow/80 leading-relaxed">{lead}</p>
          </div>
          <div className={cn("grid gap-6", paths.length > 1 && "md:grid-cols-2")}>
            {paths.map((path) => (
              <div key={path.id} className="flex flex-col rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur">
                <p className="label-caps text-sky mb-3">{path.audience}</p>
                <p className="text-snow/80 leading-relaxed mb-8 flex-1">{path.description}</p>
                <ConversionButton path={path} onDark />
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-snow/60">
            {paths.length === 1 ? "This button opens" : "Both buttons open"} a pre-filled e-mail to{" "}
            <a href={`mailto:${company.email}`} className="underline underline-offset-4 hover:text-snow">
              {company.email}
            </a>
            . If no mail programme opens, write to that address directly.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ConversionPaths;
