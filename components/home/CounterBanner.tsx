"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { supabase, RESULTS_TABLE } from "@/lib/supabaseClient";

const FALLBACK_COUNT = 1234;

function AnimatedNumber({ value }: { value: number }) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return unsubscribe;
  }, [spring]);

  return <span>{display.toLocaleString("ko-KR")}</span>;
}

export default function CounterBanner() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCount() {
      const { count, error } = await supabase
        .from(RESULTS_TABLE)
        .select("*", { count: "exact", head: true });

      if (!isMounted) return;

      if (error || count === null) {
        setCount(FALLBACK_COUNT);
        return;
      }

      setCount(count);
    }

    fetchCount();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-200 shadow-lg shadow-cyan-500/10 backdrop-blur"
    >
      <span className="text-base">👥</span>
      <span>
        이미{" "}
        <span className="font-bold text-cyan-300">
          {count === null ? "..." : <AnimatedNumber value={count} />}
        </span>
        명의 동료들이 자신의 부캐를 확인했어요!
      </span>
    </motion.div>
  );
}
