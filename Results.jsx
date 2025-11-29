import React from 'react';
import { useQuiz } from './QuizContext';

const Results = () => {
  const { score, quizData, userAnswers, restartQuiz } = useQuiz();
  const totalQuestions = quizData.length;
  const incorrectAnswers = totalQuestions - score;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-success text-white text-center">
              <h3 className="mb-0">Quiz Completed!</h3>
            </div>
            <div className="card-body text-center">
              <div className="mb-4">
                <h4>Your Score</h4>
                <div className="display-4 text-primary fw-bold">{score}/{totalQuestions}</div>
              </div>
              
              <div className="row mb-4">
                <div className="col-md-6">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h5 className="text-success">Correct</h5>
                      <h3>{score}</h3>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h5 className="text-danger">Incorrect</h5>
                      <h3>{incorrectAnswers}</h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h5>Review Your Answers:</h5>
                {quizData.map((question, index) => {
                  const isCorrect = userAnswers[index] === question.correctAnswer;
                  return (
                    <div key={index} className={`card mb-2 ${isCorrect ? 'border-success' : 'border-danger'}`}>
                      <div className="card-body">
                        <h6>Q{index + 1}: {question.question}</h6>
                        <p className="mb-1">
                          <strong>Your answer:</strong> 
                          <span className={isCorrect ? 'text-success' : 'text-danger'}>
                            {userAnswers[index] || 'Not answered'}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="mb-0">
                            <strong>Correct answer:</strong> 
                            <span className="text-success">{question.correctAnswer}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button 
                className="btn btn-primary btn-lg" 
                onClick={restartQuiz}
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;