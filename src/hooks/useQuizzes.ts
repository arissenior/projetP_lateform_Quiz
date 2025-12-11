import { useState, useEffect } from 'react';
import { Quiz, Question } from '../types';
import { mockQuizzes, mockQuestions } from '../data/mockData';

export function useQuizzes() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API request with a delay
    const fetchQuizzes = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setQuizzes(mockQuizzes);
        setError(null);
      } catch (err) {
        setError('Failed to fetch quizzes');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  const getQuizById = (id: string): Quiz | undefined => {
    return quizzes.find(quiz => quiz.id === id);
  };

  const getQuizQuestions = async (quizId: string): Promise<Question[]> => {
    // Simulate API request with a delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockQuestions.filter(question => question.quizId === quizId);
  };

  const createQuiz = async (quiz: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt' | 'playCount' | 'averageScore' | 'questionsCount'>): Promise<Quiz> => {
    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newQuiz: Quiz = {
      ...quiz,
      id: `${quizzes.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      playCount: 0,
      questionsCount: 0,
    };
    
    setQuizzes(prev => [...prev, newQuiz]);
    return newQuiz;
  };

  const addQuestionToQuiz = async (quizId: string, question: Omit<Question, 'id' | 'quizId'>): Promise<Question> => {
    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newQuestion: Question = {
      ...question,
      id: `q_${mockQuestions.length + 1}`,
      quizId,
    };
    
    // In a real app, this would update the database
    mockQuestions.push(newQuestion);
    
    // Update the question count on the quiz
    setQuizzes(prev => 
      prev.map(quiz => 
        quiz.id === quizId 
          ? { ...quiz, questionsCount: quiz.questionsCount + 1, updatedAt: new Date().toISOString() } 
          : quiz
      )
    );
    
    return newQuestion;
  };

  return {
    quizzes,
    loading,
    error,
    getQuizById,
    getQuizQuestions,
    createQuiz,
    addQuestionToQuiz
  };
}