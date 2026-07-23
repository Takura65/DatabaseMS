import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Brain, Clock, Star } from 'lucide-react';

// Static database/DBMS questions matching the quiz category theme
const QUESTIONS = [
  {
    question: "What does DBMS stand for?",
    options: [
      "Database Management System",
      "Database Monitoring System",
      "Data Basic Management Structure",
      "Digital Base Matrix Server"
    ],
    correctAnswer: 0,
  },
  {
    question: "Which SQL command is used to retrieve data from a database table?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    correctAnswer: 2,
  },
  {
    question: "What is a primary key?",
    options: [
      "A key that opens the server room",
      "A unique identifier for a record in a table",
      "A password used to encrypt database configurations",
      "The first column created in any database table"
    ],
    correctAnswer: 1,
  }
];

export default function Quiz() {
  const [user, setUser] = useState(null);
  const [quizState, setQuizState] = useState('idle'); // 'idle' | 'playing' | 'completed'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    }
    getUser();
  }, []);

  const handleStartQuiz = () => {
    setQuizState('playing');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  };

  const handleAnswerSelection = (index) => {
    setSelectedAnswer(index);
  };

  const handleNext = async () => {
    const isCorrect = selectedAnswer === QUESTIONS[currentQuestionIndex].correctAnswer;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    if (currentQuestionIndex + 1 < QUESTIONS.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizState('completed');
      await saveQuizResult(newScore);
    }
  };

  const saveQuizResult = async (finalScore) => {
    if (!user) return;
    setSaving(true);
    const scorePercentage = Math.round((finalScore / QUESTIONS.length) * 100);

    try {
      const { error: attemptError } = await supabase
        .from('quiz_attempts')
        .insert([{ user_id: user.id, score: scorePercentage }]);

      if (attemptError) throw attemptError;
    } catch (err) {
      console.error('Error saving quiz results:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5e6c4] p-8 flex flex-col items-center justify-start pt-16 font-sans">
      
      {/* Top Header Block */}
      <div className="w-full max-w-2xl text-left mb-6 pl-4">
        <h1 className="text-xl font-bold text-gray-900">Quiz</h1>
        <p className="text-xs text-gray-400 font-medium mt-0.5">
          Test what you know about databases and SQL.
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl p-10 max-w-xl w-full shadow-sm text-center border border-black/5 min-h-[340px] flex flex-col justify-center items-center">
        
        {/* State 1: IDLE / START CARD */}
        {quizState === 'idle' && (
          <div className="space-y-5 flex flex-col items-center w-full">
            {/* Brain Badge Icon Container */}
            <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
              <Brain className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">DBMS Quick Quiz</h2>
              <p className="text-xs text-gray-400 font-medium">
                5 questions · about 5 minutes
              </p>
            </div>

            {/* Sub Meta Info Pills */}
            <div className="flex items-center gap-4 text-gray-400 text-[11px] font-medium pt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 5 min
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5" /> Beginner level
              </span>
            </div>

            <button
              onClick={handleStartQuiz}
              className="mt-4 px-8 py-2.5 bg-[#2d6a6d] hover:bg-teal-700 text-white font-medium text-sm rounded-xl transition duration-200 shadow-xs"
            >
              Start Quiz
            </button>
          </div>
        )}

        {/* State 2: ACTIVE QUESTION SCREEN */}
        {quizState === 'playing' && (
          <div className="space-y-5 text-left w-full">
            <div className="flex justify-between items-center text-[11px] text-gray-400 font-bold uppercase tracking-wider">
              <span>Question {currentQuestionIndex + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(((currentQuestionIndex) / QUESTIONS.length) * 100)}% Complete</span>
            </div>

            <h3 className="text-base font-bold text-gray-900 leading-snug">
              {QUESTIONS[currentQuestionIndex].question}
            </h3>

            <div className="space-y-2.5">
              {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelection(idx)}
                  className={`w-full p-3.5 rounded-xl text-left border text-xs font-medium transition-all ${
                    selectedAnswer === idx
                      ? 'border-[#2d6a6d] bg-teal-50/50 font-semibold text-[#2d6a6d]'
                      : 'border-gray-100 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={selectedAnswer === null}
              className="w-full mt-2 py-2.5 bg-[#2d6a6d] text-white font-medium text-sm rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {currentQuestionIndex + 1 === QUESTIONS.length ? 'Finish Quiz' : 'Next Question ➔'}
            </button>
          </div>
        )}

        {/* State 3: FINISHED RESULTS CARD */}
        {quizState === 'completed' && (
          <div className="space-y-5 flex flex-col items-center w-full">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center text-lg font-bold">
              ✓
            </div>
            
            <div>
              <h2 className="text-base font-bold text-gray-900">Quiz Completed!</h2>
              <p className="text-xs text-gray-400 mt-1">
                You scored <strong className="text-gray-900">{score} out of {QUESTIONS.length}</strong> correct answers.
              </p>
              
              <div className="mt-4 p-4 bg-teal-50/40 rounded-xl inline-block min-w-[120px]">
                <span className="text-2xl font-bold text-[#2d6a6d]">
                  {Math.round((score / QUESTIONS.length) * 100)}%
                </span>
                <p className="text-[9px] uppercase tracking-wider font-bold text-gray-400 mt-0.5">
                  Final Score
                </p>
              </div>
            </div>

            <div className="flex gap-3 w-full max-w-xs pt-2">
              <button
                onClick={() => setQuizState('idle')}
                className="flex-1 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Exit
              </button>
              <button
                onClick={handleStartQuiz}
                className="flex-1 py-2 bg-[#2d6a6d] text-white text-xs font-semibold rounded-xl hover:opacity-95 transition-opacity"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}