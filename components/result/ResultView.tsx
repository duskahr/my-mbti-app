"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Persona } from "@/types/mbti";

interface ResultViewProps {
  persona: Persona;
}

export default function ResultView({ persona }: ResultViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-indigo-950/50 backdrop-blur"
      >
        <div className="text-center">
          <span className="inline-block rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-1 text-xs font-bold tracking-[0.2em] text-white">
            {persona.type}
          </span>
          <h1 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">
            {persona.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            &ldquo;{persona.tagline}&rdquo;
          </p>
        </div>

        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">
            나의 일상 특징
          </h2>
          <ul className="space-y-3">
            {persona.traits.map((trait, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                className="flex items-start gap-2 text-sm leading-relaxed text-slate-200"
              >
                <span className="mt-0.5 text-indigo-400">▸</span>
                <span>{trait}</span>
              </motion.li>
            ))}
          </ul>
        </section>

        <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4"
          >
            <p className="mb-1 text-xs font-bold text-emerald-300">
              💚 찰떡궁합 파트너
            </p>
            <p className="text-sm font-bold text-white">
              {persona.bestMatch.type} · {persona.bestMatch.title}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {persona.bestMatch.reason}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-4"
          >
            <p className="mb-1 text-xs font-bold text-rose-300">
              💥 주의가 필요한 케미
            </p>
            <p className="text-sm font-bold text-white">
              {persona.worstMatch.type} · {persona.worstMatch.title}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {persona.worstMatch.reason}
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quiz"
            className="flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-center text-sm font-bold text-slate-200 transition-all duration-300 hover:scale-105 hover:bg-white/10 active:scale-95"
          >
            테스트 다시 하기
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex-1 rounded-2xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:scale-105 hover:bg-indigo-500 active:scale-95"
          >
            {copied ? "링크가 복사되었어요!" : "결과 링크 복사하기"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
