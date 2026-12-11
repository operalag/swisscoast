// Executive Briefings: an executive briefing and municipal onboarding programme.
// Each module lives in its own file under src/data/briefings.
import { publicFinanceTokenization } from "@/data/briefings/public-finance-tokenization";
import { swissDltFramework } from "@/data/briefings/swiss-dlt-framework";
import { hederaForInstitutions } from "@/data/briefings/hedera-for-institutions";
import { earmarkedVouchersMunicipalOnboarding } from "@/data/briefings/earmarked-vouchers-municipal-onboarding";

export interface FlashCard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  title: string;
  duration: string;
  /**
   * Blocks separated by a blank line. A block that is only `**text**` is a sub-heading;
   * lines starting with "• " form a bullet list; "1. " lines form a numbered list.
   */
  content: string;
  flashCards: FlashCard[];
  quiz: QuizQuestion[];
}

export type ModuleIcon = "landmark" | "scale" | "network" | "ticket";

export interface LearningModule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ModuleIcon;
  audience: string;
  outcomes: string[];
  chapters: Chapter[];
}

export const learningModules: LearningModule[] = [
  publicFinanceTokenization,
  swissDltFramework,
  hederaForInstitutions,
  earmarkedVouchersMunicipalOnboarding,
];

/** Share of correct answers needed for a knowledge check to count as completed. */
export const PASS_THRESHOLD = 0.75;

// Overview totals are derived from the module data so they can never go stale.
export const briefingTotals = {
  modules: learningModules.length,
  chapters: learningModules.reduce((total, module) => total + module.chapters.length, 0),
  questions: learningModules.reduce(
    (total, module) => total + module.chapters.reduce((count, chapter) => count + chapter.quiz.length, 0),
    0,
  ),
  keyTerms: learningModules.reduce(
    (total, module) => total + module.chapters.reduce((count, chapter) => count + chapter.flashCards.length, 0),
    0,
  ),
};
