import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { PASS_THRESHOLD, type QuizQuestion } from "@/data/learningModules";
import { cn } from "@/lib/utils";

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
}

/** Counts correct answers from the recorded choices, so the result never lags behind the last answer. */
export const scoreAnswers = (questions: QuizQuestion[], answers: (number | null)[]): number =>
  questions.reduce((count, question, index) => count + (answers[index] === question.correctIndex ? 1 : 0), 0);

const Quiz = ({ questions, onComplete }: QuizProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => new Array(questions.length).fill(null));
  const [completed, setCompleted] = useState(false);
  const questionRef = useRef<HTMLParagraphElement>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const focusAfterChange = useRef(false);

  useEffect(() => {
    if (!focusAfterChange.current) return;
    focusAfterChange.current = false;
    const target = completed ? resultRef.current : questionRef.current;
    target?.focus();
  }, [completed, currentIndex]);

  const question = questions[currentIndex];
  const selectedAnswer = answers[currentIndex];
  const answered = selectedAnswer !== null;
  const progress = ((currentIndex + (answered ? 1 : 0)) / questions.length) * 100;

  const handleAnswer = (index: number) => {
    if (answered) return;
    setAnswers((previous) => previous.map((value, i) => (i === currentIndex ? index : value)));
  };

  const handleNext = () => {
    focusAfterChange.current = true;
    if (currentIndex === questions.length - 1) {
      setCompleted(true);
      onComplete(scoreAnswers(questions, answers), questions.length);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleRetry = () => {
    focusAfterChange.current = true;
    setCurrentIndex(0);
    setAnswers(new Array(questions.length).fill(null));
    setCompleted(false);
  };

  if (completed) {
    const correct = scoreAnswers(questions, answers);
    const percentage = Math.round((correct / questions.length) * 100);
    const passed = correct / questions.length >= PASS_THRESHOLD;
    return (
      <div className="max-w-2xl rounded-lg border border-border bg-card p-6 sm:p-8 shadow-elegant">
        <p className="label-caps text-primary mb-4">Knowledge check — result</p>
        <p ref={resultRef} tabIndex={-1} className="text-4xl sm:text-5xl font-light heading-tight text-foreground focus:outline-none">
          <span className="sr-only">Knowledge check result: </span>{correct} of {questions.length}
        </p>
        <p className="mt-3 text-muted-foreground">
          {passed
            ? "Chapter completed. The points below are the ones to carry into your next committee meeting."
            : `Review the briefing and try again. ${Math.ceil(PASS_THRESHOLD * questions.length)} correct answers complete the chapter.`}
        </p>
        <Progress value={percentage} className="h-2 mt-6" aria-label={`${percentage} percent correct`} />

        <ul className="mt-8 space-y-4">
          {questions.map((item, index) => {
            const isCorrect = answers[index] === item.correctIndex;
            return (
              <li key={item.question} className="flex gap-3 text-sm leading-relaxed">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-label="Correct" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-destructive" aria-label="Incorrect" />
                )}
                <span>
                  <span className="text-foreground">{item.question}</span>
                  <span className="block text-muted-foreground mt-1">{item.options[item.correctIndex]}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <Button onClick={handleRetry} variant="outline" className="mt-8 min-h-11">
          <RotateCcw className="h-4 w-4 mr-2" /> Take the check again
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="label-caps text-muted-foreground">Knowledge check</h3>
        <span className="text-sm text-muted-foreground tabular-nums">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <Progress value={progress} className="h-1.5" aria-label="Progress through the knowledge check" />

      <div className="rounded-lg border border-border bg-card p-5 sm:p-8 shadow-elegant space-y-6">
        <p ref={questionRef} tabIndex={-1} className="text-base sm:text-lg text-foreground leading-relaxed focus:outline-none">
          <span className="sr-only">Question {currentIndex + 1} of {questions.length}: </span>{question.question}
        </p>

        <div className="space-y-3">
          {question.options.map((option, i) => {
            const isSelected = selectedAnswer === i;
            const isCorrect = i === question.correctIndex;
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleAnswer(i)}
                disabled={answered}
                className={cn(
                  "w-full text-left p-3 sm:p-4 rounded-md border transition-colors duration-200 flex items-center gap-3",
                  !answered && "border-border hover:border-primary hover:bg-muted",
                  answered && isCorrect && "border-primary bg-primary/10",
                  answered && isSelected && !isCorrect && "border-destructive/60 bg-destructive/5",
                  answered && !isCorrect && !isSelected && "border-border opacity-60",
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-xs font-medium text-muted-foreground">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm sm:text-base text-foreground">{option}</span>
                {answered && isCorrect && <CheckCircle2 className="h-5 w-5 text-primary ml-auto shrink-0" aria-label="Correct answer" />}
                {answered && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 text-destructive ml-auto shrink-0" aria-label="Your answer, incorrect" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="rounded-md bg-muted border border-border p-4" role="status">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="font-medium text-foreground">
                {selectedAnswer === question.correctIndex ? "Correct. " : "Not quite. "}
              </strong>
              {question.explanation}
            </p>
          </div>
        )}

        {answered && (
          <div className="flex justify-end">
            <Button onClick={handleNext} className="min-h-11">{currentIndex === questions.length - 1 ? "Show result" : "Next question"}</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
