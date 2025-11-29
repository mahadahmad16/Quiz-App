import React from 'react';
import { useQuiz } from './QuizContext';

const Quiz = () => {
  const { 
    currentQuestion, 
    userAnswers, 
    quizData, 
    selectAnswer, 
    nextQuestion, 
    prevQuestion 
  } = useQuiz();

  const currentQuiz = quizData[currentQuestion];
  const isLastQuestion = currentQuestion === quizData.length - 1;
  const isAnswerSelected = userAnswers[currentQuestion] !== undefined;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Question {currentQuestion + 1} of {quizData.length}</h4>
            </div>
            <div className="card-body">
              <h5 className="card-title">{currentQuiz.question}</h5>
              <div className="mt-4">
                {currentQuiz.options.map((option, index) => (
                  <div key={index} className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="quizOption"
                      id={`option-${index}`}
                      checked={userAnswers[currentQuestion] === option}
                      onChange={() => selectAnswer(option)}
                    />
                    <label className="form-check-label" htmlFor={`option-${index}`}>
                      {option}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="card-footer">
              <div className="d-flex justify-content-between">
                <button 
                  className="btn btn-secondary" 
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={nextQuestion}
                  disabled={!isAnswerSelected}
                >
                  {isLastQuestion ? 'Finish Quiz' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;