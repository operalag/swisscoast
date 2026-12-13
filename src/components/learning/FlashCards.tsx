import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import type { FlashCard as FlashCardType } from "@/data/learningModules";

interface FlashCardsProps {
  cards: FlashCardType[];
}

/** Key terms of a chapter: the term on the front, its definition on the back. */
const FlashCards = ({ cards }: FlashCardsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const card = cards[currentIndex];

  const go = (index: number) => {
    setIsFlipped(false);
    setCurrentIndex(Math.max(0, Math.min(index, cards.length - 1)));
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center justify-between">
        <h3 className="label-caps text-muted-foreground">Key terms</h3>
        <span className="text-sm text-muted-foreground tabular-nums">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        Key term {currentIndex + 1} of {cards.length}: {card.front}. {isFlipped ? `Definition: ${card.back}` : "Term shown."}
      </p>

      <button
        type="button"
        onClick={() => setIsFlipped((flipped) => !flipped)}
        aria-label={isFlipped ? `Show the term for ${card.front}` : `Show the definition of ${card.front}`}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative w-full transition-transform duration-500 motion-reduce:transition-none"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            minHeight: "220px",
          }}
        >
          <div
            aria-hidden={isFlipped}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-lg border border-border bg-card p-6 sm:p-8 text-center shadow-elegant"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="label-caps text-primary mb-4">Term</p>
            <p className="text-lg sm:text-xl font-light text-foreground leading-relaxed">{card.front}</p>
            <p className="text-xs text-muted-foreground mt-5">Select to show the definition</p>
          </div>

          <div
            aria-hidden={!isFlipped}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-gradient-ocean p-6 sm:p-8 text-center text-snow"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <p className="label-caps text-sky mb-4">Definition</p>
            <p className="text-base sm:text-lg leading-relaxed">{card.back}</p>
            <p className="text-xs text-snow/60 mt-5">Select to return to the term</p>
          </div>
        </div>
      </button>

      <div className="flex items-center justify-between pt-2">
        <Button variant="outline" size="sm" className="min-h-11" onClick={() => go(currentIndex - 1)} disabled={currentIndex === 0}>
          <ChevronLeft className="h-4 w-4 mr-1" /> Previous
        </Button>
        <Button variant="ghost" size="sm" className="min-h-11" onClick={() => go(0)}>
          <RotateCcw className="h-4 w-4 mr-1" /> Start again
        </Button>
        <Button variant="outline" size="sm" className="min-h-11" onClick={() => go(currentIndex + 1)} disabled={currentIndex === cards.length - 1}>
          Next <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default FlashCards;
