import { useState } from 'react';
import { questions } from './data/questions';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const handleOptionClick = (optionIndex) => {
    if (showFeedback) return;

    setSelectedOption(optionIndex);
    setShowFeedback(true);

    if (optionIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setQuizFinished(false);
  };

  const getOptionClass = (optionIndex) => {
    if (!showFeedback) {
      return selectedOption === optionIndex ? 'option selected' : 'option';
    }

    if (optionIndex === currentQuestion.correctAnswer) {
      return 'option correct';
    }

    if (optionIndex === selectedOption) {
      return 'option incorrect';
    }

    return 'option';
  };

  return (
    <div className="app">
      <header className="header">
        <h1>React Quiz</h1>
        <p className="subtitle">Test your React knowledge</p>
      </header>

      <main className="quiz-card">
        {quizFinished ? (
          <div className="results">
            <h2>Quiz Complete!</h2>
            <p className="score-display">
              You scored <strong>{score}</strong> out of{' '}
              <strong>{totalQuestions}</strong>
            </p>
            <p className="score-message">
              {score === totalQuestions
                ? 'Perfect score! You know React well.'
                : score >= totalQuestions / 2
                  ? 'Good job! Keep practicing.'
                  : 'Keep learning — you will get there!'}
            </p>
            <button className="btn btn-primary" onClick={handleRestart}>
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="progress">
              <span>
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
                }}
              />
            </div>

            <h2 className="question">{currentQuestion.question}</h2>

            <ul className="options">
              {currentQuestion.options.map((option, index) => (
                <li key={index}>
                  <button
                    className={getOptionClass(index)}
                    onClick={() => handleOptionClick(index)}
                    disabled={showFeedback}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </button>
                </li>
              ))}
            </ul>

            {showFeedback && (
              <div className="feedback">
                <p>
                  {selectedOption === currentQuestion.correctAnswer
                    ? 'Correct!'
                    : `Incorrect. The answer is "${currentQuestion.options[currentQuestion.correctAnswer]}".`}
                </p>
                <button className="btn btn-primary" onClick={handleNext}>
                  {currentIndex < totalQuestions - 1
                    ? 'Next Question'
                    : 'See Results'}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
