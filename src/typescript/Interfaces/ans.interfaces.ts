export interface QuizAnswer {
  id: number;
  answer_text: string;
  is_correct: "0" | "1";
  question: {
    id: number;
  }[];
}
