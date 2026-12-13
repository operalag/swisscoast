import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { stackStages } from "@/data/technology";
import { cn } from "@/lib/utils";

/**
 * Interactive diagram of the tokenization stack:
 * origination → minting & compliance → custody & KYC/AML → secondary market & redemption.
 */
const StackDiagram = () => {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stackStages[active];
  const last = stackStages.length - 1;

  const selectStage = (index: number, moveFocus = false) => {
    setActive(index);
    if (moveFocus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % stackStages.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active - 1 + stackStages.length) % stackStages.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === undefined) return;
    event.preventDefault();
    selectStage(next, true);
  };

  return (
    <div className="rounded-lg border border-border bg-card shadow-elegant overflow-hidden">
      <div
        role="tablist"
        aria-label="Stages of the tokenization stack"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 lg:grid-cols-4 border-b border-border"
      >
        {stackStages.map((item, index) => {
          const selected = index === active;
          const done = index < active;
          return (
            <button
              ref={(element) => { tabRefs.current[index] = element; }}
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "relative flex items-center gap-3 px-4 py-4 sm:px-6 sm:py-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                "border-border [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0",
                selected ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                  selected
                    ? "border-primary-foreground/40 bg-primary-foreground/10"
                    : done
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground",
                )}
              >
                {item.step}
              </span>
              <span className="min-w-0">
                <span className={cn("block text-sm font-medium leading-tight", !selected && "text-foreground")}>{item.short}</span>
              </span>
              {index < last && (
                <ChevronRight
                  className={cn(
                    "hidden lg:block absolute -right-2.5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full bg-card",
                    selected || done ? "text-primary" : "text-muted-foreground",
                  )}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${stage.id}`}
        tabIndex={0}
        className="p-6 sm:p-10 focus-visible:outline-none"
      >
        <div key={stage.id} className="animate-fade-in-up motion-reduce:animate-none">
          <p className="label-caps text-primary mb-3">
            Stage {stage.step} of {String(stackStages.length).padStart(2, "0")}
          </p>
          <h3 className="text-2xl sm:text-3xl font-light heading-tight">{stage.title}</h3>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">{stage.summary}</p>

          <div className="mt-8 grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <p className="label-caps text-muted-foreground mb-4">What happens</p>
              <ol className="space-y-3">
                {stage.activities.map((activity, index) => (
                  <li key={activity} className="flex gap-4 text-sm sm:text-base leading-relaxed">
                    <span className="mt-0.5 text-xs font-medium text-primary tabular-nums">{index + 1}</span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="space-y-6">
              <div>
                <dt className="label-caps text-muted-foreground mb-2">On the ledger</dt>
                <dd className="text-sm sm:text-base leading-relaxed">{stage.onLedger}</dd>
              </div>
              <div>
                <dt className="label-caps text-muted-foreground mb-2">Control</dt>
                <dd className="text-sm sm:text-base leading-relaxed">{stage.control}</dd>
              </div>
              <div>
                <dt className="label-caps text-muted-foreground mb-2">Who is involved</dt>
                <dd className="flex flex-wrap gap-2">
                  {stage.parties.map((party) => (
                    <span key={party} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                      {party}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="label-caps text-muted-foreground mb-2">Result of this stage</dt>
                <dd className="text-sm sm:text-base leading-relaxed">{stage.output}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActive((i) => Math.max(i - 1, 0))}
            disabled={active === 0}
            className="inline-flex min-h-11 items-center gap-2 px-2 label-caps text-primary disabled:text-muted-foreground/50 disabled:cursor-not-allowed hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous stage
          </button>
          <div className="flex gap-1.5" aria-hidden="true">
            {stackStages.map((item, index) => (
              <span
                key={item.id}
                className={cn("h-1 w-8 rounded-full transition-colors duration-300", index <= active ? "bg-primary" : "bg-border")}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActive((i) => Math.min(i + 1, last))}
            disabled={active === last}
            className="inline-flex min-h-11 items-center gap-2 px-2 label-caps text-primary disabled:text-muted-foreground/50 disabled:cursor-not-allowed hover:text-foreground transition-colors"
          >
            Next stage <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StackDiagram;
