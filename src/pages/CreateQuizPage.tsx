import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizzes } from '../hooks/useQuizzes';
import { useAuth } from '../contexts/AuthContext';
import { Question, Quiz } from '../types';
import QuizCreator from '../components/quiz/QuizCreator';

const CreateQuizPage: React.FC = () => {
  const { createQuiz, addQuestionToQuiz } = useQuizzes();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if not authenticated or not a creator/admin
  if (!isAuthenticated || (user && user.role !== 'creator' && user.role !== 'admin')) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-gray-600 mb-8">
          You need to be logged in as a creator or admin to create quizzes.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="bg-primary text-white px-4 py-2 rounded-md"
        >
          Login
        </button>
      </div>
    );
  }

  const handleSaveQuiz = async (
    quizData: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt' | 'playCount' | 'averageScore' | 'questionsCount'>,
    questions: Omit<Question, 'id' | 'quizId'>[]
  ) => {
    setIsSubmitting(true);
    
    try {
      // Create the quiz first
      const newQuiz = await createQuiz(quizData);
      
      // Then add all questions
      for (const question of questions) {
        await addQuestionToQuiz(newQuiz.id, question);
      }
      
      // Navigate to the quiz page
      navigate(`/quiz/${newQuiz.id}`);
    } catch (error) {
      console.error('Error creating quiz:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold mb-8">Create a New Quiz</h1>
        <QuizCreator onSave={handleSaveQuiz} />
      </div>
    </div>
  );
};

export default CreateQuizPage;