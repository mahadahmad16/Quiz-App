import React, { createContext, useContext, useState } from 'react';

const QuizContext = createContext();

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

export const QuizProvider = ({ children }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const quizData = [
    {
      id: 1,
      question: "What is the capital of Pakistan?",
      options: ["Rawalpindi", "Gujranwala", "Lahore", "Islamabad"],
      correctAnswer: "Islamabad"
    },
    {
      id: 2,
      question: "Which language is used for web development?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correctAnswer: "JavaScript"
    },
    {
      id: 3,
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      correctAnswer: "4"
    },
    {
      id: 4,
      question: "At what temperature(Celsius) does water boil at?",
      options: ["0", "50", "100", "98"],
      correctAnswer: "100"
    },
    {
      id: 5,
      question: "What is the national animal of Pakistan?",
      options: ["Horse", "Markhor", "Lion", "Camel"],
      correctAnswer: "Markhor"
    }
  ];

  const selectAnswer = (answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answer;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateScore();
      setQuizCompleted(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    quizData.forEach((question, index) => {
      if (userAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    setScore(correct);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswers([]);
    setQuizCompleted(false);
    setScore(0);
  };

  const value = {
    currentQuestion,
    userAnswers,
    quizCompleted,
    score,
    quizData,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    restartQuiz
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};