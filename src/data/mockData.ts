import { Quiz, Question, User, QuizResult } from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'johndoe',
    email: 'john@example.com',
    role: 'player',
    createdAt: '2023-01-15T10:30:00Z',
    profilePicture: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    username: 'janesmith',
    email: 'jane@example.com',
    role: 'creator',
    createdAt: '2023-02-20T14:45:00Z',
    profilePicture: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    username: 'adminuser',
    email: 'admin@quizzy.com',
    role: 'admin',
    createdAt: '2022-12-01T09:00:00Z',
    profilePicture: 'https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

// Mock Quizzes
export const mockQuizzes: Quiz[] = [
  {
    id: '1',
    title: 'History of Science',
    description: 'Test your knowledge about the greatest scientific discoveries throughout history.',
    creatorId: '2',
    createdAt: '2023-03-10T11:20:00Z',
    updatedAt: '2023-03-15T09:45:00Z',
    isPublic: true,
    category: 'Science',
    tags: ['history', 'science', 'discoveries'],
    difficulty: 'medium',
    timeLimit: 600,
    coverImage: 'https://images.pexels.com/photos/256262/pexels-photo-256262.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    questionsCount: 10,
    playCount: 356,
    averageScore: 72.5
  },
  {
    id: '2',
    title: 'World Geography Challenge',
    description: 'Explore countries, capitals, and geographical wonders in this challenging quiz.',
    creatorId: '2',
    createdAt: '2023-04-05T15:30:00Z',
    updatedAt: '2023-04-07T14:20:00Z',
    isPublic: true,
    category: 'Geography',
    tags: ['countries', 'capitals', 'world'],
    difficulty: 'hard',
    coverImage: 'https://images.pexels.com/photos/269633/pexels-photo-269633.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    questionsCount: 15,
    playCount: 289,
    averageScore: 68.3
  },
  {
    id: '3',
    title: 'Basic Programming Concepts',
    description: 'Learn and test fundamental programming concepts across different languages.',
    creatorId: '3',
    createdAt: '2023-02-18T10:15:00Z',
    updatedAt: '2023-02-20T16:40:00Z',
    isPublic: true,
    category: 'Programming',
    tags: ['coding', 'basics', 'computer science'],
    difficulty: 'easy',
    timeLimit: 450,
    coverImage: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    questionsCount: 8,
    playCount: 412,
    averageScore: 81.7
  },
  {
    id: '4',
    title: 'Movie Trivia',
    description: 'How well do you know your favorite films? Test your movie knowledge!',
    creatorId: '1',
    createdAt: '2023-05-12T19:25:00Z',
    updatedAt: '2023-05-13T09:10:00Z',
    isPublic: true,
    category: 'Entertainment',
    tags: ['movies', 'cinema', 'trivia'],
    difficulty: 'medium',
    coverImage: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    questionsCount: 12,
    playCount: 178,
    averageScore: 75.2
  }
];

// Mock Questions (for the first quiz only)
export const mockQuestions: Question[] = [
  {
    id: '1',
    quizId: '1',
    text: 'Who is credited with the discovery of penicillin?',
    type: 'multiple-choice',
    options: [
      { id: 'a', text: 'Alexander Fleming', isCorrect: true },
      { id: 'b', text: 'Louis Pasteur', isCorrect: false },
      { id: 'c', text: 'Marie Curie', isCorrect: false },
      { id: 'd', text: 'Robert Koch', isCorrect: false }
    ],
    explanation: 'Alexander Fleming discovered penicillin in 1928 when he noticed that a mold (Penicillium notatum) had contaminated one of his culture plates and inhibited bacterial growth.',
    points: 10
  },
  {
    id: '2',
    quizId: '1',
    text: 'The theory of evolution by natural selection was proposed by:',
    type: 'multiple-choice',
    options: [
      { id: 'a', text: 'Gregor Mendel', isCorrect: false },
      { id: 'b', text: 'Charles Darwin', isCorrect: true },
      { id: 'c', text: 'Alfred Russel Wallace', isCorrect: false },
      { id: 'd', text: 'Rosalind Franklin', isCorrect: false }
    ],
    explanation: 'Charles Darwin published "On the Origin of Species" in 1859, which detailed his theory of evolution by natural selection.',
    points: 10
  },
  {
    id: '3',
    quizId: '1',
    text: 'Einstein\'s theory of relativity introduced the equation E=mc².',
    type: 'true-false',
    options: [
      { id: 'a', text: 'True', isCorrect: true },
      { id: 'b', text: 'False', isCorrect: false }
    ],
    explanation: 'Albert Einstein\'s special theory of relativity, published in 1905, included the mass-energy equivalence formula E=mc².',
    points: 5
  },
  {
    id: '4',
    quizId: '1',
    text: 'What scientific instrument is shown in this image?',
    type: 'image',
    imageUrl: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    options: [
      { id: 'a', text: 'Microscope', isCorrect: true },
      { id: 'b', text: 'Telescope', isCorrect: false },
      { id: 'c', text: 'Spectrometer', isCorrect: false },
      { id: 'd', text: 'Centrifuge', isCorrect: false }
    ],
    explanation: 'The image shows a microscope, which is used to view objects that are too small to be seen by the naked eye.',
    points: 10
  }
];

// Mock Quiz Results
export const mockQuizResults: QuizResult[] = [
  {
    id: '1',
    userId: '1',
    quizId: '1',
    score: 25,
    totalPossibleScore: 35,
    completedAt: '2023-05-20T14:30:00Z',
    timeSpent: 420,
    correctAnswers: 3,
    totalQuestions: 4
  },
  {
    id: '2',
    userId: '1',
    quizId: '2',
    score: 90,
    totalPossibleScore: 150,
    completedAt: '2023-05-22T16:45:00Z',
    timeSpent: 580,
    correctAnswers: 9,
    totalQuestions: 15
  },
  {
    id: '3',
    userId: '2',
    quizId: '3',
    score: 70,
    totalPossibleScore: 80,
    completedAt: '2023-05-18T11:20:00Z',
    timeSpent: 390,
    correctAnswers: 7,
    totalQuestions: 8
  }
];