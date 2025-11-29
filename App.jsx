import React from 'react';
import { QuizProvider, useQuiz } from './QuizContext';
import Quiz from './Quiz';
import Results from './Results';

const QuizApp = () => {
  const { quizCompleted } = useQuiz();

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <header className="bg-dark text-white text-center py-3 mb-4">
            <h1>Quiz App</h1>
            <p className="mb-0">231370157 - Mahad Ahmad</p>
          </header>
        </div>
      </div>
      
      {quizCompleted ? <Results /> : <Quiz />}
    </div>
  );
};

const App = () => {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  );
};

export default App;