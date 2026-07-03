import { MbtiLetter, MbtiType, QuizAnswer } from "@/types/mbti";

type Scores = Record<MbtiLetter, number>;

const EMPTY_SCORES: Scores = {
  E: 0,
  I: 0,
  S: 0,
  N: 0,
  T: 0,
  F: 0,
  J: 0,
  P: 0,
};

// 동점일 경우 우선순위를 갖는 알파벳 (기획 명세서 4번 항목)
const TIE_PRIORITY: Record<string, MbtiLetter> = {
  EI: "I",
  SN: "N",
  TF: "T",
  JP: "P",
};

function pickLetter(scores: Scores, a: MbtiLetter, b: MbtiLetter): MbtiLetter {
  if (scores[a] > scores[b]) return a;
  if (scores[b] > scores[a]) return b;
  return TIE_PRIORITY[`${a}${b}`];
}

export function calculateMbti(answers: QuizAnswer[]): MbtiType {
  const scores = answers.reduce<Scores>(
    (acc, answer) => {
      acc[answer.letter] += 1;
      return acc;
    },
    { ...EMPTY_SCORES }
  );

  const ei = pickLetter(scores, "E", "I");
  const sn = pickLetter(scores, "S", "N");
  const tf = pickLetter(scores, "T", "F");
  const jp = pickLetter(scores, "J", "P");

  return `${ei}${sn}${tf}${jp}` as MbtiType;
}
