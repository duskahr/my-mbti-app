"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { QUESTIONS } from "@/lib/mbtiData";
import { calculateMbti } from "@/lib/scoring";
import { supabase, RESULTS_TABLE } from "@/lib/supabaseClient";
import { QuizAnswer, QuizOption } from "@/types/mbti";
import ProgressBar from "@/components/quiz/ProgressBar";
import QuestionCard from "@/components/quiz/QuestionCard";
import LoadingAnalysis from "@/components/quiz/LoadingAnalysis";

const ANALYSIS_DELAY_MS = 1100;

export default function QuizFlow() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSelect = useCallback(
    async (option: QuizOption) => {
      const question = QUESTIONS[currentIndex];
      const nextAnswers: QuizAnswer[] = [
        ...answers,
        { questionId: question.id, optionId: option.id, letter: option.letter },
      ];

      const isLastQuestion = currentIndex === QUESTIONS.length - 1;

      if (!isLastQuestion) {
        setAnswers(nextAnswers);
        setCurrentIndex((prev) => prev + 1);
        return;
      }

      setIsAnalyzing(true);
      const mbtiType = calculateMbti(nextAnswers);

      const persisted = supabase.from(RESULTS_TABLE).insert({
        mbti_type: mbtiType,
        answers: nextAnswers,
      });

      await Promise.all([
        persisted.then(({ error }) => {
          if (error) console.error("결과 저장 실패:", error.message);
        }),
        new Promise((resolve) => setTimeout(resolve, ANALYSIS_DELAY_MS)),
      ]);

      router.push(`/result/${mbtiType}`);
    },
    [answers, currentIndex, router]
  );

  if (isAnalyzing) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <LoadingAnalysis />
      </div>
    );
  }

  const question = QUESTIONS[currentIndex];

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-16">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-10">
          <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />
        </div>

        <AnimatePresence mode="wait">
          <QuestionCard
            key={question.id}
            question={question}
            onSelect={handleSelect}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
