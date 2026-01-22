const QuizData = [
  {
    question_id: 1,
    ques_title: "Which technology is most popular in frontend?",
    ans_id: 4,
    options: [
      { id: 1, ans: "Angular" },
      { id: 2, ans: "Vue" },
      { id: 3, ans: "Svelte" },
      { id: 4, ans: "React" }
    ]
  },
  {
    question_id: 2,
    ques_title: "Which language is primarily used with React?",
    ans_id: 1,
    options: [
      { id: 1, ans: "JavaScript" },
      { id: 2, ans: "Python" },
      { id: 3, ans: "PHP" },
      { id: 4, ans: "C++" }
    ]
  },
  {
    question_id: 3,
    ques_title: "Which CSS framework is utility-first?",
    ans_id: 3,
    options: [
      { id: 1, ans: "Bootstrap" },
      { id: 2, ans: "Material UI" },
      { id: 3, ans: "Tailwind CSS" },
      { id: 4, ans: "Bulma" }
    ]
  },
  {
    question_id: 4,
    ques_title: "Which hook is used for state in React?",
    ans_id: 2,
    options: [
      { id: 1, ans: "useEffect" },
      { id: 2, ans: "useState" },
      { id: 3, ans: "useMemo" },
      { id: 4, ans: "useRef" }
    ]
  },
  {
    question_id: 5,
    ques_title: "Redux Toolkit helps mainly with?",
    ans_id: 1,
    options: [
      { id: 1, ans: "State management" },
      { id: 2, ans: "Routing" },
      { id: 3, ans: "Styling" },
      { id: 4, ans: "Authentication" }
    ]
  },
  {
    question_id: 6,
    ques_title: "Which command creates a Vite + React app?",
    ans_id: 3,
    options: [
      { id: 1, ans: "npm create react-app" },
      { id: 2, ans: "npm init react" },
      { id: 3, ans: "npm create vite@latest" },
      { id: 4, ans: "npx react-new" }
    ]
  },
  {
    question_id: 7,
    ques_title: "Which HTTP method is used to fetch data?",
    ans_id: 1,
    options: [
      { id: 1, ans: "GET" },
      { id: 2, ans: "POST" },
      { id: 3, ans: "PUT" },
      { id: 4, ans: "DELETE" }
    ]
  },
  {
    question_id: 8,
    ques_title: "Which library is used for routing in React?",
    ans_id: 2,
    options: [
      { id: 1, ans: "Redux" },
      { id: 2, ans: "React Router" },
      { id: 3, ans: "Axios" },
      { id: 4, ans: "Zustand" }
    ]
  },
  {
    question_id: 9,
    ques_title: "Which tool helps with API requests?",
    ans_id: 4,
    options: [
      { id: 1, ans: "Webpack" },
      { id: 2, ans: "Babel" },
      { id: 3, ans: "ESLint" },
      { id: 4, ans: "Axios" }
    ]
  },
  {
    question_id: 10,
    ques_title: "Which statement about React is true?",
    ans_id: 1,
    options: [
      { id: 1, ans: "It is component-based" },
      { id: 2, ans: "It is a backend framework" },
      { id: 3, ans: "It replaces HTML" },
      { id: 4, ans: "It only works with Redux" }
    ]
  },

  /* -------- NEW MULTIPLE-CHOICE QUESTIONS -------- */

  {
    question_id: 11,
    ques_title: "Which of the following are frontend technologies?",
    type: "multiple",
    correct_ans_ids: [1, 3, 4],
    options: [
      { id: 1, ans: "React" },
      { id: 2, ans: "Node.js" },
      { id: 3, ans: "Vue" },
      { id: 4, ans: "Angular" }
    ]
  },
  {
    question_id: 12,
    ques_title: "Which tools are used for state management in React?",
    type: "multiple",
    correct_ans_ids: [1, 3],
    options: [
      { id: 1, ans: "Redux Toolkit" },
      { id: 2, ans: "Axios" },
      { id: 3, ans: "Zustand" },
      { id: 4, ans: "React Router" }
    ]
  },
  {
    question_id: 13,
    ques_title: "Which of the following improve React performance?",
    type: "multiple",
    correct_ans_ids: [1, 2, 4],
    options: [
      { id: 1, ans: "useMemo" },
      { id: 2, ans: "useCallback" },
      { id: 3, ans: "Inline functions everywhere" },
      { id: 4, ans: "React.memo" }
    ]
  }
];

export default QuizData;
