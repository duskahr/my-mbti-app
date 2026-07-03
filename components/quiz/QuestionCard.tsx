"use client";

import { motion } from "framer-motion";
import { QuizOption, QuizQuestion } from "@/types/mbti";

interface QuestionCardProps {
  question: QuizQuestion;
  onSelect: (option: QuizOption) => void;
}

export default function QuestionCard({ question, onSelect }: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full"
    >
      <p className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-cyan-400">
        {question.dimension}
      </p>
      <h2 className="mb-10 text-center text-xl font-bold leading-snug text-white sm:text-2xl">
        {question.question}
      </h2>

      <div className="flex flex-col gap-4">
        {question.options.map((option, index) => (
          <motion.button
            key={option.id}
            type="button"
            onClick={() => onSelect(option)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
            className="group w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-xl backdrop-blur transition-all duration-300 hover:scale-105 hover:border-indigo-400/50 hover:bg-indigo-500/10 active:scale-95"
          >
            <span className="mb-1 block text-xs font-bold text-indigo-300">
              {option.id}
            </span>
            <span className="block text-sm leading-relaxed text-slate-200 group-hover:text-white sm:text-base">
              {option.text}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
