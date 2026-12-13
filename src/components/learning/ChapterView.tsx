import { Fragment, useState, type ReactNode, type RefObject } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Clock, Layers, ListChecks } from "lucide-react";
import FlashCards from "./FlashCards";
import Quiz from "./Quiz";
import type { Chapter } from "@/data/learningModules";

interface ChapterViewProps {
  chapter: Chapter;
  onQuizComplete: (chapterId: string, score: number, total: number) => void;
  headingRef?: RefObject<HTMLHeadingElement>;
}

/** Renders inline **bold** and *italic* as elements, without injecting HTML. */
const inline = (text: string): ReactNode =>
  text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-medium text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });

const renderContent = (content: string) =>
  content.split(/\n\s*\n/).map((rawBlock, index) => {
    const block = rawBlock.trim();
    if (!block) return null;
    const lines = block.split("\n").map((line) => line.trim());

    if (lines.length === 1 && /^\*\*[^*]+\*\*$/.test(block)) {
      return (
        <h3 key={index} className="text-lg sm:text-xl font-medium text-foreground mt-8 mb-3 first:mt-0">
          {block.slice(2, -2)}
        </h3>
      );
    }

    if (lines.every((line) => line.startsWith("•"))) {
      return (
        <ul key={index} className="my-4 space-y-2.5">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{inline(line.replace(/^•\s*/, ""))}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (lines.every((line) => /^\d+\.\s/.test(line))) {
      return (
        <ol key={index} className="my-4 space-y-2.5">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <span className="text-xs font-medium text-primary tabular-nums mt-1 w-4 shrink-0">{i + 1}</span>
              <span>{inline(line.replace(/^\d+\.\s*/, ""))}</span>
            </li>
          ))}
        </ol>
      );
    }

    return (
      <p key={index} className="my-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {inline(lines.join(" "))}
      </p>
    );
  });

const ChapterView = ({ chapter, onQuizComplete, headingRef }: ChapterViewProps) => {
  const [activeTab, setActiveTab] = useState("content");

  return (
    <div className="space-y-6">
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 text-2xl sm:text-3xl font-light text-foreground heading-tight focus:outline-none">{chapter.title}</h2>
        <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {chapter.duration} reading time
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-3 h-auto">
          <TabsTrigger value="content" className="flex items-center gap-1.5 py-2 text-xs sm:text-sm">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Briefing
          </TabsTrigger>
          <TabsTrigger value="flashcards" className="flex items-center gap-1.5 py-2 text-xs sm:text-sm">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Key terms
          </TabsTrigger>
          <TabsTrigger value="quiz" className="flex items-center gap-1.5 py-2 text-xs sm:text-sm">
            <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Check</span>
            <span className="hidden sm:inline">Knowledge check</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="mt-6">
          <div className="max-w-3xl">{renderContent(chapter.content)}</div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashCards cards={chapter.flashCards} />
        </TabsContent>

        <TabsContent value="quiz" className="mt-6">
          <Quiz questions={chapter.quiz} onComplete={(score, total) => onQuizComplete(chapter.id, score, total)} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChapterView;
