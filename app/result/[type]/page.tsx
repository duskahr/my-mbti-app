import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PERSONAS } from "@/lib/mbtiData";
import { MbtiType } from "@/types/mbti";
import ResultView from "@/components/result/ResultView";

interface ResultPageParams {
  params: Promise<{ type: string }>;
}

function getPersona(type: string) {
  const mbtiType = type.toUpperCase() as MbtiType;
  return PERSONAS[mbtiType];
}

export async function generateMetadata({
  params,
}: ResultPageParams): Promise<Metadata> {
  const { type } = await params;
  const persona = getPersona(type);

  if (!persona) return {};

  return {
    title: `${persona.title} (${persona.type}) | 내 IT 부캐 찾기`,
    description: persona.tagline,
    openGraph: {
      title: `${persona.title} (${persona.type})`,
      description: persona.tagline,
    },
  };
}

export function generateStaticParams() {
  return Object.keys(PERSONAS).map((type) => ({ type }));
}

export default async function ResultPage({ params }: ResultPageParams) {
  const { type } = await params;
  const persona = getPersona(type);

  if (!persona) {
    notFound();
  }

  return <ResultView persona={persona} />;
}
