import { useState, useEffect } from 'react';
import exams from './data/Exams.json'
import Navbar from './components/Navbar'


// Helper function to shuffle an array
const shuffleArray = (array) => {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Main App component
export default function App() {
    const [view, setView] = useState('selection'); // 'selection', 'exam', 'results', 'review'
    const [currentExam, setCurrentExam] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [timer, setTimer] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(null);
    const [timeTaken, setTimeTaken] = useState(0);
    const [score, setScore] = useState(null);
    const [correctCount, setCorrectCount] = useState(0);
    const [incorrectCount, setIncorrectCount] = useState(0);

    // Effect to handle the timer
    useEffect(() => {
        if (timer !== null) {
            const interval = setInterval(() => {
                setTimeRemaining(prevTime => {
                    if (prevTime <= 0) {
                        clearInterval(interval);
                        // Time's up, submit the exam
                        handleSubmitExam();
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    // Function to start a new exam
    const startExam = (examId) => {
        const selectedExam = exams.find(e => e.id === examId);
        if (selectedExam) {
            const shuffledQuestions = shuffleArray(selectedExam.questions);
            setCurrentExam({ ...selectedExam, questions: shuffledQuestions });
            setCurrentQuestionIndex(0);
            setUserAnswers({});
            setTimeRemaining(selectedExam.timeLimit * 60);
            setTimeTaken(0);
            setTimer(Date.now()); // Start timer
            setView('exam');
        }
    };

    // Function to handle option selection
    const handleAnswerSelect = (questionId, optionIndex) => {
        setUserAnswers(prevAnswers => ({
            ...prevAnswers,
            [questionId]: optionIndex
        }));
    };

    // Function to navigate to the next question
    const handleNextQuestion = () => {
        if (currentQuestionIndex < currentExam.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    // Function to navigate to the previous question
    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    // Function to submit the exam
    const handleSubmitExam = () => {
        setTimer(null); // Stop the timer
        setTimeTaken(currentExam.timeLimit * 60 - timeRemaining);

        let correct = 0;
        let incorrect = 0;
        currentExam.questions.forEach(q => {
            if (userAnswers[q.id] !== undefined) {
                if (userAnswers[q.id] + 1 === q.correctAnswer) {
                    correct++;
                } else {
                    incorrect++;
                }
            } else {
                incorrect++; // Unanswered questions are incorrect
            }
        });

        setCorrectCount(correct);
        setIncorrectCount(incorrect);
        setScore(Math.round((correct / currentExam.questions.length) * 100));
        setView('results');
    };

    // Function to return to the exam selection screen
    const handleShowExamSelection = () => {
        setView('selection');
        setCurrentExam(null);
    };

    // Function to handle login (placeholder)
    const handleLogin = () => {
        alert("Sign In functionality is not implemented yet!");
    };

    // Helper function to format time (MM:SS)
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Render components based on the current view state
    const renderContent = () => {
        switch (view) {
            case 'selection':
                return (
                    <div id="exam-selection" className="bg-white rounded-lg shadow-md p-6 mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Practice Exams</h2>
                        <p className="text-gray-600 mb-6">Each exam contains 30 multiple-choice questions with a 30-minute time limit. Select an exam to begin your practice.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {exams.map(exam => (
                                <div key={exam.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => startExam(exam.id)}>
                                    <h3 className="text-lg font-bold text-gray-800">{exam.title}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{exam.description}</p>
                                    <span className="inline-block mt-3 text-sm text-blue-600 font-medium">Start Exam <i className="fas fa-arrow-right ml-1"></i></span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'exam':
                const currentQuestion = currentExam.questions[currentQuestionIndex];
                const totalQuestions = currentExam.questions.length;
                const progressPercentage = ((currentExam.timeLimit * 60 - timeRemaining) / (currentExam.timeLimit * 60)) * 100;

                return (
                    <div id="exam-interface" className="bg-white rounded-lg shadow-md p-6 mb-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                            <div>
                                <h2 id="exam-title" className="text-2xl font-bold text-gray-800">{currentExam.title}</h2>
                                <p id="exam-description" className="text-gray-600">{currentExam.description}</p>
                            </div>
                            <div className="flex items-center mt-4 md:mt-0">
                                <div className="relative w-16 h-16 mr-4">
                                    <svg className="w-full h-full" viewBox="0 0 36 36">
                                        <path
                                            d="M18 2.0845
                                            a 15.9155 15.9155 0 0 1 0 31.831
                                            a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke="#e6e6e6"
                                            strokeWidth="3"
                                        />
                                        <path
                                            id="progress-ring"
                                            className="progress-ring__circle"
                                            d="M18 2.0845
                                            a 15.9155 15.9155 0 0 1 0 31.831
                                            a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke="#4f46e5"
                                            strokeWidth="3"
                                            strokeDasharray="100, 100"
                                            strokeDashoffset={100 - progressPercentage}
                                        />
                                        <text x="18" y="20.5" textAnchor="middle" fontSize="9" fill="#4f46e5" fontWeight="bold" id="timer-text">{formatTime(timeRemaining)}</text>
                                    </svg>
                                </div>
                                <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full">
                                    <span id="question-counter">{currentQuestionIndex + 1}/{totalQuestions}</span>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-6">
                            <div id="question-container" className="mb-8 transition-all duration-300">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">{currentQuestion.text}</h3>
                                {currentQuestion.code && (
                                    <div className="bg-gray-800 text-white rounded-md p-4 mb-4 font-mono text-sm overflow-x-auto">
                                        <pre>{currentQuestion.code}</pre>
                                    </div>
                                )}
                                <div className="space-y-3">
                                    {currentQuestion.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-center p-4 border rounded-md cursor-pointer transition-colors 
                                                ${userAnswers[currentQuestion.id] === index ? 'bg-blue-100 border-blue-600' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                                            onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                                        >
                                            <span className={`w-6 h-6 flex items-center justify-center rounded-full border-2 
                                                ${userAnswers[currentQuestion.id] === index ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-400 text-gray-700'}`}>
                                                {String.fromCharCode(65 + index)}
                                            </span>
                                            <span className="ml-4 text-gray-700 font-medium flex-1">{option}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <button
                                    id="prev-btn"
                                    className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    onClick={handlePreviousQuestion}
                                    disabled={currentQuestionIndex === 0}
                                >
                                    <i className="fas fa-arrow-left mr-2"></i> Previous
                                </button>
                                {currentQuestionIndex === totalQuestions - 1 ? (
                                    <button
                                        id="submit-btn"
                                        className="bg-green-600 text-white px-6 py-2 rounded-md font-medium hover:bg-green-700 transition"
                                        onClick={handleSubmitExam}
                                    >
                                        Submit Exam <i className="fas fa-check ml-2"></i>
                                    </button>
                                ) : (
                                    <button
                                        id="next-btn"
                                        className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition"
                                        onClick={handleNextQuestion}
                                    >
                                        Next <i className="fas fa-arrow-right ml-2"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'results':
                const scoreOffset = 100 - score;
                return (
                    <div id="results-screen" className="bg-white rounded-lg shadow-md p-8 text-center">
                        <div className="max-w-md mx-auto">
                            <div className="w-32 h-32 mx-auto mb-6 relative">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                    <path
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="#e6e6e6"
                                        strokeWidth="3"
                                    />
                                    <path
                                        id="result-progress"
                                        className="progress-ring__circle"
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke={score >= 70 ? '#10b981' : '#ef4444'} // Green for pass, red for fail
                                        strokeWidth="3"
                                        strokeDasharray="100, 100"
                                        strokeDashoffset={scoreOffset}
                                    />
                                    <text x="18" y="22" textAnchor="middle" fontSize="10" fill={score >= 70 ? '#10b981' : '#ef4444'} fontWeight="bold" id="score-text">{score}%</text>
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Exam Completed!</h2>
                            <p id="result-message" className="text-gray-600 mb-6">
                                You scored <span id="score-value" className="font-bold">{correctCount}</span> out of {currentExam.questions.length}
                            </p>

                            <div className="bg-gray-100 rounded-lg p-4 mb-6 text-left">
                                <div className="flex justify-between mb-2">
                                    <span className="text-gray-700">Correct Answers:</span>
                                    <span id="correct-answers" className="font-medium">{correctCount}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-gray-700">Incorrect Answers:</span>
                                    <span id="incorrect-answers" className="font-medium">{incorrectCount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Time Taken:</span>
                                    <span id="time-taken" className="font-medium">{formatTime(timeTaken)}</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <button
                                    id="review-btn"
                                    className="bg-indigo-100 text-indigo-700 px-6 py-2 rounded-md font-medium hover:bg-indigo-200 transition"
                                    onClick={() => setView('review')}
                                >
                                    <i className="fas fa-list-check mr-2"></i> Review Answers
                                </button>
                                <button
                                    id="new-exam-btn"
                                    className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition"
                                    onClick={handleShowExamSelection}
                                >
                                    <i className="fas fa-redo mr-2"></i> Take Another Exam
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'review':
                return (
                    <div id="review-screen" className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Review Your Answers</h2>
                            <button
                                id="back-to-results"
                                className="text-blue-600 hover:text-blue-800 font-medium"
                                onClick={() => setView('results')}
                            >
                                <i className="fas fa-arrow-left mr-1"></i> Back to Results
                            </button>
                        </div>

                        <div id="review-questions" className="space-y-6">
                            {currentExam.questions.map((question) => {
                                const userAnswer = userAnswers[question.id];
                                const isCorrect = userAnswer !== undefined && userAnswer + 1 === question.correctAnswer;
                                const userOptionClass = isCorrect ? 'bg-green-100' : 'bg-red-100';

                                return (
                                    <div key={question.id} className="p-4 border rounded-md">
                                        <p className="font-semibold text-lg mb-2">Q{question.id}. {question.text}</p>
                                        {question.code && (
                                            <div className="bg-gray-800 text-white rounded-md p-4 mb-4 font-mono text-sm overflow-x-auto">
                                                <pre>{question.code}</pre>
                                            </div>
                                        )}
                                        <div className="space-y-2">
                                            {question.options.map((option, index) => (
                                                <div
                                                    key={index}
                                                    className={`p-3 rounded-md flex items-center transition-colors 
                                                        ${index === question.correctAnswer - 1 ? 'bg-green-100 border-green-600' : ''}
                                                        ${userAnswer === index ? userOptionClass : 'bg-gray-50'}`}
                                                >
                                                    <span className={`w-6 h-6 flex items-center justify-center rounded-full border-2 mr-4 font-medium
                                                        ${index === question.correctAnswer - 1 ? 'bg-green-600 border-green-600 text-white' : ''}
                                                        ${userAnswer === index && !isCorrect ? 'bg-red-600 border-red-600 text-white' : ''}
                                                        ${index !== question.correctAnswer - 1 && userAnswer !== index ? 'bg-gray-200 text-gray-700 border-gray-400' : ''}`}>
                                                        {String.fromCharCode(65 + index)}
                                                    </span>
                                                    <span className={`flex-1 ${index === question.correctAnswer - 1 ? 'text-green-800 font-semibold' : 'text-gray-700'}`}>
                                                        {option}
                                                    </span>
                                                    {userAnswer === index && isCorrect && <i className="fas fa-check text-green-600"></i>}
                                                    {userAnswer === index && !isCorrect && <i className="fas fa-times text-red-600"></i>}
                                                    {userAnswer !== index && index === question.correctAnswer - 1 && <i className="fas fa-check text-green-600"></i>}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 p-3 bg-indigo-50 rounded-md">
                                            <p className="font-semibold text-indigo-700">Explanation:</p>
                                            <p className="text-sm text-indigo-700 mt-1">{question.explanation}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            <Navbar />
            

            <div className="container mx-auto px-4 py-8 max-w-6xl">


                <main>
                    {renderContent()}
                </main>

                <footer className="text-center text-gray-600 text-sm mt-12">
                    <p>© 2023 PCEP Python Certification Practice. All rights reserved.</p>
                    <p className="mt-2">This is not an official Python Institute website. For official certification information, visit <a href="https://pythoninstitute.org" className="text-blue-600 hover:underline" target="_blank">pythoninstitute.org</a></p>
                </footer>
            </div>
        </>
    );
}
