import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuizzes } from '../hooks/useQuizzes';
import { useAuth } from '../contexts/AuthContext';
import { Question, Quiz, QuestionOption, QuizResult } from '../types';
import QuestionCard from '../components/quiz/QuestionCard';
import Button from '../components/common/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Clock, Award, Flag, CheckCircle, XCircle } from 'lucide-react';

const QuizPage: React.FC = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const { getQuizById, getQuizQuestions } = useQuizzes();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(QuestionOption | null)[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  
  // Load quiz and questions
  useEffect(() => {
    const fetchQuizData = async () => {
      if (!quizId) {
        setError('Quiz not found');
        setLoading(false);
        return;
      }
      
      try {
        const quizData = getQuizById(quizId);
        if (!quizData) {
          setError('Quiz not found');
          setLoading(false);
          return;
        }
        
        setQuiz(quizData);
        
        const questionData = await getQuizQuestions(quizId);
        setQuestions(questionData);
        
        // Initialize selected options array with nulls
        setSelectedOptions(new Array(questionData.length).fill(null));
        
        // Set time remaining if quiz has a time limit
        if (quizData.timeLimit) {
          setTimeRemaining(quizData.timeLimit);
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to load quiz');
        setLoading(false);
      }
    };
    
    fetchQuizData();
  }, [quizId, getQuizById, getQuizQuestions]);
  
  // Timer countdown when quiz is started
  useEffect(() => {
    let timer: number | undefined;
    
    if (quizStarted && timeRemaining !== null && timeRemaining > 0 && !quizCompleted) {
      timer = window.setInterval(() => {
        setTimeRemaining(prev => {
          if (prev === null || prev <= 1) {
            clearInterval(timer);
            // Time's up, end the quiz
            completeQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [quizStarted, timeRemaining, quizCompleted]);
  
  const startQuiz = () => {
    setQuizStarted(true);
  };
  
  const handleAnswerSelected = (option: QuestionOption) => {
    const newSelectedOptions = [...selectedOptions];
    newSelectedOptions[currentQuestionIndex] = option;
    setSelectedOptions(newSelectedOptions);
    setShowFeedback(true);
  };
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowFeedback(false);
    } else {
      completeQuiz();
    }
  };
  
  const completeQuiz = () => {
    // Calculate results
    let correctAnswers = 0;
    let totalScore = 0;
    let totalPossibleScore = 0;
    
    questions.forEach((question, index) => {
      totalPossibleScore += question.points;
      
      if (selectedOptions[index]?.isCorrect) {
        correctAnswers++;
        totalScore += question.points;
      }
    });
    
    // Create result object
    const quizResult: QuizResult = {
      id: `result_${Date.now()}`,
      userId: user?.id || 'guest',
      quizId: quizId || '',
      score: totalScore,
      totalPossibleScore,
      completedAt: new Date().toISOString(),
      timeSpent: quiz?.timeLimit ? quiz.timeLimit - (timeRemaining || 0) : 0,
      correctAnswers,
      totalQuestions: questions.length
    };
    
    setResult(quizResult);
    setQuizCompleted(true);
  };
  
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (error || !quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quiz Not Found</h2>
          <p className="text-gray-600 mb-6">The quiz you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }
  
  if (quizCompleted && result) {
    // Results screen
    const scorePercentage = Math.round((result.score / result.totalPossibleScore) * 100);
    let message = '';
    let messageColor = '';
    
    if (scorePercentage >= 80) {
      message = 'Excellent! You aced it!';
      messageColor = 'text-green-600';
    } else if (scorePercentage >= 60) {
      message = 'Great job! You did well!';
      messageColor = 'text-blue-600';
    } else if (scorePercentage >= 40) {
      message = 'Good effort! Keep practicing!';
      messageColor = 'text-yellow-600';
    } else {
      message = 'Keep trying! You\'ll do better next time!';
      messageColor = 'text-red-600';
    }
    
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Quiz Results</CardTitle>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
                <span className="text-3xl font-bold text-primary">{scorePercentage}%</span>
              </div>
              <h3 className={`text-xl font-semibold ${messageColor}`}>{message}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <div className="flex items-center mb-2">
                  <CheckCircle className="text-green-500 mr-2" size={20} />
                  <h4 className="font-medium">Correct Answers</h4>
                </div>
                <p className="text-2xl font-semibold text-green-700">{result.correctAnswers} / {result.totalQuestions}</p>
              </div>
                  primary: {
          DEFAULT: 'hsl(262 83.3% 57.8%)',
          foreground: 'hsl(210 20% 98%)',
        },
        secondary: {
          DEFAULT: 'hsl(187 95% 28.2%)',
          foreground: 'hsl(210 20% 98%)',
        },
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex items-center mb-2">
                  <Award className="text-blue-500 mr-2" size={20} />
                  <h4 className="font-medium">Total Score</h4>
                </div>
                <p className="text-2xl font-semibold text-blue-700">{result.score} / {result.totalPossibleScore}</p>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <div className="flex items-center mb-2">
                  <Clock className="text-purple-500 mr-2" size={20} />
                  <h4 className="font-medium">Time Spent</h4>
                </div>
                <p className="text-2xl font-semibold text-purple-700">
                  {formatTime(result.timeSpent)}
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <Button onClick={() => navigate('/explore')} className="mr-4">
                Find More Quizzes
              </Button>
              <Button variant="outline" onClick={() => {
                setQuizStarted(false);
                setQuizCompleted(false);
                setCurrentQuestionIndex(0);
                setSelectedOptions(new Array(questions.length).fill(null));
                setShowFeedback(false);
                setTimeRemaining(quiz.timeLimit || null);
              }}>
                Retry Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Quiz Summary</h3>
          
          {questions.map((question, index) => {
            const userAnswer = selectedOptions[index];
            const isCorrect = userAnswer?.isCorrect;
            
            return (
              <div key={question.id} className="mb-4 p-4 bg-white rounded-lg border">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium mb-1">Question {index + 1}</p>
                    <p className="mb-2">{question.text}</p>
                    
                    <div className="flex items-center mb-1">
                      <span className="text-sm font-medium mr-2">Your answer:</span>
                      <span className={`text-sm ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {userAnswer?.text || 'Not answered'}
                      </span>
                      {isCorrect ? (
                        <CheckCircle className="text-green-500 ml-1" size={16} />
                      ) : (
                        <XCircle className="text-red-500 ml-1" size={16} />
                      )}
                    </div>
                    
                    {!isCorrect && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium mr-2">Correct answer:</span>
                        <span>{question.options.find(opt => opt.isCorrect)?.text}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    {isCorrect ? (
                      <span className="text-green-600">+{question.points} points</span>
                    ) : (
                      <span className="text-red-600">0 points</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  
  if (!quizStarted) {
    // Quiz intro screen
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
        <Card>
          <div className="relative">
            <img 
              src={quiz.coverImage || 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'} 
              alt={quiz.title}
              className="w-full h-48 object-cover rounded-t-lg"
            />
          </div>
          
          <CardContent className="pt-6">
            <h1 className="text-2xl font-bold mb-2">{quiz.title}</h1>
            <p className="text-gray-600 mb-6">{quiz.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <Award className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Difficulty</p>
                  <p className="font-medium">
                    {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <Flag className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Questions</p>
                  <p className="font-medium">{questions.length} questions</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <Clock className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Time Limit</p>
                  <p className="font-medium">
                    {quiz.timeLimit ? `${Math.floor(quiz.timeLimit / 60)} minutes` : 'No time limit'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="border-t pt-6">
              {!isAuthenticated ? (
                <div className="bg-yellow-50 border border-yellow-100 rounded p-4 mb-6">
                  <p className="text-yellow-800">
                    You're not logged in. Your results won\'t be saved. 
                    <a href="/login\" className=\"text-primary underline ml-1">Log in</a> to track your progress.
                  </p>
                </div>
              ) : null}
              
              <Button onClick={startQuiz} size="lg" className="w-full sm:w-auto">
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // Quiz in progress
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold">{quiz.title}</h1>
          <p className="text-gray-600">
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        
        {timeRemaining !== null && (
          <div className="text-right">
            <p className="text-gray-600 text-sm">Time Remaining</p>
            <p className={`text-lg font-medium ${timeRemaining < 60 ? 'text-red-600' : ''}`}>
              {formatTime(timeRemaining)}
            </p>
          </div>
        )}
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
        <div 
          className="bg-primary h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>
      
      <div className="flex justify-center">
        <QuestionCard
          question={questions[currentQuestionIndex]}
          onAnswer={handleAnswerSelected}
          showFeedback={showFeedback}
          selectedOption={selectedOptions[currentQuestionIndex]}
          isLastQuestion={currentQuestionIndex === questions.length - 1}
          onNext={handleNextQuestion}
        />
      </div>
    </div>
  );
};

export default QuizPage;