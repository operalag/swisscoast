import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Landmark, Network, Scale, Ticket, type LucideIcon } from "lucide-react";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import ChapterView from "@/components/learning/ChapterView";
import ConversionPaths from "@/components/site/ConversionPaths";
import { PageHero, Section, SectionHeading } from "@/components/site/Section";
import { briefingTotals, learningModules, PASS_THRESHOLD, type LearningModule, type ModuleIcon } from "@/data/learningModules";
import { cn } from "@/lib/utils";

type QuizResults = Record<string, { score: number; total: number }>;

const STORAGE_KEY = "swisscoast-briefings-progress";

const icons: Record<ModuleIcon, LucideIcon> = {
  landmark: Landmark,
  scale: Scale,
  network: Network,
  ticket: Ticket,
};

const loadResults = (): QuizResults => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as QuizResults) : {};
  } catch {
    return {};
  }
};

const isPassed = (results: QuizResults, chapterId: string) => {
  const result = results[chapterId];
  return Boolean(result) && result.score / result.total >= PASS_THRESHOLD;
};

const moduleProgress = (results: QuizResults, module: LearningModule) =>
  Math.round((module.chapters.filter((chapter) => isPassed(results, chapter.id)).length / module.chapters.length) * 100);

const format = [
  {
    title: "Briefing",
    description: "Each chapter reads like a board paper: ten to twelve minutes, plain language, sources checked.",
  },
  {
    title: "Key terms",
    description: "The five terms of each chapter that you need to follow the discussion with counsel and suppliers.",
  },
  {
    title: "Knowledge check",
    description: "Four questions that test judgement rather than recall, each with a short explanation.",
  },
];

const Briefings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quizResults, setQuizResults] = useState<QuizResults>(loadResults);
  const moduleHeadingRef = useRef<HTMLHeadingElement>(null);
  const chapterHeadingRef = useRef<HTMLHeadingElement>(null);
  const moduleButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusIntent = useRef<"module" | "chapter" | null>(null);
  const returnModuleId = useRef<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quizResults));
    } catch {
      // Progress simply stays in memory if storage is unavailable.
    }
  }, [quizResults]);

  const activeModule = learningModules.find((module) => module.id === searchParams.get("module"));
  const requestedChapter = Number(searchParams.get("chapter") ?? "1") - 1;
  const chapterIndex =
    activeModule && Number.isInteger(requestedChapter) && requestedChapter >= 0 && requestedChapter < activeModule.chapters.length
      ? requestedChapter
      : 0;

  const openModule = (moduleId: string) => {
    focusIntent.current = "module";
    setSearchParams({ module: moduleId, chapter: "1" });
  };

  const selectChapter = (moduleId: string, chapter: number) => {
    focusIntent.current = "chapter";
    setSearchParams({ module: moduleId, chapter: String(chapter + 1) });
  };

  useEffect(() => {
    if (!activeModule) {
      if (!returnModuleId.current) return;
      const moduleId = returnModuleId.current;
      returnModuleId.current = null;
      window.scrollTo({ top: 0 });
      moduleButtonRefs.current[moduleId]?.focus({ preventScroll: true });
      return;
    }
    if (!focusIntent.current) return;
    const intent = focusIntent.current;
    focusIntent.current = null;
    if (intent === "module") {
      window.scrollTo({ top: 0 });
      moduleHeadingRef.current?.focus({ preventScroll: true });
    } else {
      chapterHeadingRef.current?.scrollIntoView({ block: "start" });
      chapterHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [activeModule, chapterIndex]);

  const handleQuizComplete = (chapterId: string, score: number, total: number) => {
    setQuizResults((previous) => ({ ...previous, [chapterId]: { score, total } }));
  };

  if (!activeModule) {
    return (
      <>
        <Seo
          title="Executive Briefings — Tokenization for Authorities, Utilities and Banks | Swisscoast AG"
          description="An executive briefing and municipal onboarding programme on public-sector tokenization, the Swiss DLT framework, Hedera for institutions and earmarked voucher schemes."
          path="/briefings"
          keywords="executive briefing tokenization, Swiss DLT Act training, municipal onboarding digital vouchers, Hedera for institutions, Registerwertrechte Schulung, Tokenisierung öffentliche Hand"
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Swisscoast Executive Briefings",
            itemListElement: learningModules.map((module, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Course",
                name: module.title,
                description: module.description,
                provider: { "@type": "Organization", name: "Swisscoast AG", url: "https://swisscoast.org" },
              },
            })),
          }}
        />
        <PageHero
        backdrop="interlaken"
          eyebrow="EXECUTIVE BRIEFINGS"
          title="An executive briefing and municipal onboarding programme"
          lead="For authorities, infrastructure operators and financial institutions that need to decide on tokenization, not to programme it. Read at your own pace, or use the chapters to prepare a council or board session."
        >
          <dl className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-muted-foreground">
            {[
              [briefingTotals.modules, "modules"],
              [briefingTotals.chapters, "chapters"],
              [briefingTotals.keyTerms, "key terms"],
              [briefingTotals.questions, "check questions"],
            ].map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-2">
                <dt className="order-2">{label}</dt>
                <dd className="text-2xl font-light text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </PageHero>

        <Section>
          <SectionHeading eyebrow="THE MODULES" title="Four briefings for decision-makers" />
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {learningModules.map((module, index) => {
              const Icon = icons[module.icon];
              const progress = moduleProgress(quizResults, module);
              return (
                <article key={module.id} className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8 shadow-elegant">
                  <div className="flex items-start justify-between mb-6">
                    <Icon className="h-8 w-8 text-primary" strokeWidth={1.25} aria-hidden="true" />
                    <span className="label-caps text-muted-foreground">Module {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="text-2xl font-light heading-tight">{module.title}</h2>
                  <p className="mt-2 text-sm text-primary">{module.subtitle}</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{module.description}</p>

                  <p className="label-caps text-muted-foreground mt-6 mb-2">For</p>
                  <p className="text-sm leading-relaxed">{module.audience}</p>

                  <p className="label-caps text-muted-foreground mt-6 mb-2">After this briefing you can</p>
                  <ul className="space-y-2 text-sm text-muted-foreground flex-1">
                    {module.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-3 leading-relaxed">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-border">
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                      <span>{module.chapters.length} chapters</span>
                      <span>{progress}% completed</span>
                    </div>
                    <Progress value={progress} className="h-1.5" aria-label={`${module.title}: ${progress} percent completed`} />
                    <Button
                      ref={(element) => { moduleButtonRefs.current[module.id] = element; }}
                      className="mt-6 min-h-11 w-full sm:w-auto"
                      onClick={() => openModule(module.id)}
                    >
                      {progress > 0 && progress < 100 ? "Continue briefing" : progress === 100 ? "Review briefing" : "Open briefing"}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section tone="sky">
          <SectionHeading
            eyebrow="FORMAT"
            title="Built for a committee, not a classroom"
            lead="Every chapter closes with the questions to raise at your next committee meeting. Your progress is stored only in this browser."
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {format.map((item, index) => (
              <div key={item.title} className="rounded-lg bg-card border border-border p-6 sm:p-8 shadow-elegant">
                <span className="label-caps text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-light mt-3 mb-3 heading-tight">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground max-w-3xl">
            The briefings are general information as of December 2026. They are not legal, tax or investment advice and
            do not replace an assessment of your own situation by qualified counsel.
          </p>
        </Section>

        <ConversionPaths
          only="public-sector"
          title="Bring the briefing to your council or board"
          lead="Use the modules as preparation and discuss your own project with us afterwards."
        />
      </>
    );
  }

  const chapter = activeModule.chapters[chapterIndex];
  const progress = moduleProgress(quizResults, activeModule);
  const Icon = icons[activeModule.icon];

  return (
    <section className="bg-background pt-24 sm:pt-28 pb-20">
      <Seo
        title={`${activeModule.title} — Executive Briefing | Swisscoast AG`}
        description={activeModule.description}
        path="/briefings"
      />
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              returnModuleId.current = activeModule.id;
              setSearchParams({});
            }}
            className="min-h-11 text-muted-foreground hover:text-foreground -ml-2 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" /> All briefings
          </Button>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <aside className="lg:w-72 shrink-0">
              <div className="lg:sticky lg:top-24 space-y-5">
                <div>
                  <Icon className="h-7 w-7 text-primary" strokeWidth={1.25} aria-hidden="true" />
                  <h1 ref={moduleHeadingRef} tabIndex={-1} className="text-xl font-light heading-tight mt-3 focus:outline-none">{activeModule.title}</h1>
                  <div className="flex items-center gap-3 mt-3">
                    <Progress value={progress} className="h-1.5 flex-1" aria-label={`${progress} percent completed`} />
                    <span className="text-xs text-muted-foreground tabular-nums">{progress}%</span>
                  </div>
                </div>

                <nav aria-label="Chapters" className="space-y-1">
                  {activeModule.chapters.map((item, index) => {
                    const passed = isPassed(quizResults, item.id);
                    const isActive = index === chapterIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectChapter(activeModule.id, index)}
                        aria-current={isActive ? "step" : undefined}
                        className={cn(
                          "w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors duration-200 flex items-start gap-3",
                          isActive ? "bg-secondary text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted",
                        )}
                      >
                        {passed ? (
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-label="Completed" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-border flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                        )}
                        <span>{item.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <ChapterView key={chapter.id} chapter={chapter} onQuizComplete={handleQuizComplete} headingRef={chapterHeadingRef} />

              <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
                <Button variant="outline" size="sm" className="min-h-11" onClick={() => selectChapter(activeModule.id, chapterIndex - 1)} disabled={chapterIndex === 0}>
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Chapter {chapterIndex + 1} of {activeModule.chapters.length}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11"
                  onClick={() => selectChapter(activeModule.id, chapterIndex + 1)}
                  disabled={chapterIndex === activeModule.chapters.length - 1}
                >
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Briefings;
