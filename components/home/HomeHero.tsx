"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import CounterBanner from "@/components/home/CounterBanner";

export default function HomeHero() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <CounterBanner />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl"
        >
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
            &lsquo;IT 부캐&rsquo; 테스트
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mt-5 max-w-sm text-balance text-sm leading-relaxed text-slate-400 sm:text-base"
        >
          협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무
          페르소나는?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-10"
        >
          <Link
            href="/quiz"
            className="group relative inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:scale-105 hover:bg-indigo-500 active:scale-95 sm:w-auto"
          >
            <span className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-70" />
            내 IT 부캐 확인하러 가기
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-4 text-xs text-slate-500"
        >
          8개의 질문 · 약 1분 소요
        </motion.p>
      </div>
    </div>
  );
}
