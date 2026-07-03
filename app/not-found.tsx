import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl">🤔</p>
      <h1 className="mt-4 text-xl font-bold text-white">
        존재하지 않는 결과예요
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        올바른 MBTI 결과 링크인지 확인해 주세요.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:scale-105 hover:bg-indigo-500 active:scale-95"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
