"use client";

import { motion } from "framer-motion";

export default function LoadingAnalysis() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center gap-6 text-center"
    >
      <motion.div
        className="h-16 w-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-400"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
      />
      <div>
        <p className="text-lg font-bold text-white">
          당신의 IT 부캐를 분석하고 있어요
        </p>
        <p className="mt-2 text-sm text-slate-400">
          8가지 답변을 조합하는 중...
        </p>
      </div>
    </motion.div>
  );
}
