export interface QuizOption {
  id: number;
  ans: string;
}

export interface QuizQuestion {
  question_id: number;
  ques_title: string;
  ans_id?: number;
  options: QuizOption[];
  type?:string;
  correct_ans_ids?:number[],
}
