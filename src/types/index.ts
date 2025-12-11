export interface User {
  id: string;
  username: string;
  email: string;
  role: 'player' | 'creator' | 'admin';
  createdAt: string;
  profilePicture?: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  imageUrl?: string;
}

export type QuestionType = 'multiple-choice' | 'true-false' | 'text' | 'image';

export interface Question {
  id: string;
  quizId: string;
  text: string;
  type: QuestionType;
  options: QuestionOption[];
  explanation?: string;
  points: number;
  timeLimit?: number; // in seconds
  imageUrl?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  category: string;
  tags: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit?: number; // in seconds (for entire quiz)
  coverImage?: string;
  questionsCount: number;
  playCount: number;
  averageScore?: number;
}

export interface QuizResult {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalPossibleScore: number;
  completedAt: string;
  timeSpent: number; // in seconds
  correctAnswers: number;
  totalQuestions: number;
}

export interface UserStats {
  totalQuizzesTaken: number;
  averageScore: number;
  totalPoints: number;
  badges: string[];
  rank?: number; // global rank
  categoryRanks?: Record<string, number>; // ranks by category
}