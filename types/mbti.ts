export type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface QuizOption {
  id: "A" | "B";
  text: string;
  letter: MbtiLetter;
}

export interface QuizQuestion {
  id: number;
  dimension: string;
  question: string;
  options: [QuizOption, QuizOption];
}

export interface QuizAnswer {
  questionId: number;
  optionId: "A" | "B";
  letter: MbtiLetter;
}

export interface MatchInfo {
  type: MbtiType;
  title: string;
  reason: string;
}

export interface Persona {
  type: MbtiType;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}
