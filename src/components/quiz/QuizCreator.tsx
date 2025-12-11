import React, { useState } from 'react';
import { PlusCircle, Trash2, Save } from 'lucide-react';
import { Question, QuestionOption, QuestionType, Quiz } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../common/Card';

interface QuizCreatorProps {
  onSave: (quiz: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt' | 'playCount' | 'averageScore' | 'questionsCount'>, questions: Omit<Question, 'id' | 'quizId'>[]) => Promise<void>;
}

const QuizCreator: React.FC<QuizCreatorProps> = ({ onSave }) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  
  // Quiz details
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDescription, setQuizDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [isPublic, setIsPublic] = useState(true);
  const [timeLimit, setTimeLimit] = useState('');
  const [coverImage, setCoverImage] = useState('');
  
  // Questions
  const [questions, setQuestions] = useState<Omit<Question, 'id' | 'quizId'>[]>([
    {
      text: '',
      type: 'multiple-choice',
      options: [
        { id: '1', text: '', isCorrect: true },
        { id: '2', text: '', isCorrect: false },
        { id: '3', text: '', isCorrect: false },
        { id: '4', text: '', isCorrect: false }
      ],
      points: 10,
      explanation: ''
    }
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: '',
        type: 'multiple-choice',
        options: [
          { id: `${Date.now()}-1`, text: '', isCorrect: true },
          { id: `${Date.now()}-2`, text: '', isCorrect: false },
          { id: `${Date.now()}-3`, text: '', isCorrect: false },
          { id: `${Date.now()}-4`, text: '', isCorrect: false }
        ],
        points: 10,
        explanation: ''
      }
    ]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      const newQuestions = [...questions];
      newQuestions.splice(index, 1);
      setQuestions(newQuestions);
    }
  };

  const handleQuestionChange = (index: number, field: keyof Question, value: any) => {
    const newQuestions = [...questions];
    (newQuestions[index] as any)[field] = value;
    setQuestions(newQuestions);
  };

  const handleQuestionTypeChange = (index: number, newType: QuestionType) => {
    const newQuestions = [...questions];
    newQuestions[index].type = newType;
    
    // Reset options based on question type
    if (newType === 'true-false') {
      newQuestions[index].options = [
        { id: `${Date.now()}-1`, text: 'True', isCorrect: true },
        { id: `${Date.now()}-2`, text: 'False', isCorrect: false }
      ];
    } else if (newQuestions[index].options.length < 2) {
      newQuestions[index].options = [
        { id: `${Date.now()}-1`, text: '', isCorrect: true },
        { id: `${Date.now()}-2`, text: '', isCorrect: false },
        { id: `${Date.now()}-3`, text: '', isCorrect: false },
        { id: `${Date.now()}-4`, text: '', isCorrect: false }
      ];
    }
    
    setQuestions(newQuestions);
  };

  const handleOptionChange = (questionIndex: number, optionIndex: number, field: keyof QuestionOption, value: any) => {
    const newQuestions = [...questions];
    (newQuestions[questionIndex].options[optionIndex] as any)[field] = value;
    
    // If we're setting this option as correct, set all others as incorrect for radio button behavior
    if (field === 'isCorrect' && value === true) {
      newQuestions[questionIndex].options.forEach((option, idx) => {
        if (idx !== optionIndex) {
          option.isCorrect = false;
        }
      });
    }
    
    setQuestions(newQuestions);
  };

  const addOption = (questionIndex: number) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options.push({
      id: `${Date.now()}`,
      text: '',
      isCorrect: false
    });
    setQuestions(newQuestions);
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    if (questions[questionIndex].options.length > 2) {
      const newQuestions = [...questions];
      newQuestions[questionIndex].options.splice(optionIndex, 1);
      
      // If we removed the correct option, set the first one as correct
      if (!newQuestions[questionIndex].options.some(opt => opt.isCorrect)) {
        newQuestions[questionIndex].options[0].isCorrect = true;
      }
      
      setQuestions(newQuestions);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    
    // Validate quiz data
    if (!quizTitle.trim() || !quizDescription.trim() || !category.trim()) {
      alert('Please fill in all required quiz details.');
      setIsLoading(false);
      return;
    }
    
    // Validate questions
    const isValid = questions.every(q => {
      if (!q.text.trim()) return false;
      return q.options.every(opt => opt.text.trim() !== '');
    });
    
    if (!isValid) {
      alert('Please fill in all question and option fields.');
      setIsLoading(false);
      return;
    }
    
    // Prepare quiz data
    const quizData: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt' | 'playCount' | 'averageScore' | 'questionsCount'> = {
      title: quizTitle,
      description: quizDescription,
      creatorId: user.id,
      isPublic,
      category,
      tags: tags.split(',').map(t => t.trim()).filter(t => t !== ''),
      difficulty,
      timeLimit: timeLimit ? parseInt(timeLimit) * 60 : undefined, // Convert minutes to seconds
      coverImage: coverImage || undefined
    };
    
    try {
      await onSave(quizData, questions);
      // Reset form or redirect will happen in the parent component
    } catch (error) {
      console.error('Error saving quiz:', error);
      alert('Failed to save quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit}>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quiz Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                label="Quiz Title *"
                placeholder="Enter a catchy title for your quiz"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                fullWidth
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  className="w-full rounded-md border border-input p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  rows={4}
                  placeholder="Describe what your quiz is about"
                  value={quizDescription}
                  onChange={(e) => setQuizDescription(e.target.value)}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Category *"
                  placeholder="e.g., History, Science, Entertainment"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
                
                <Input
                  label="Tags (comma separated)"
                  placeholder="e.g., sports, geography, trivia"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Difficulty
                  </label>
                  <select
                    className="w-full rounded-md border border-input p-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                
                <Input
                  label="Time Limit (minutes)"
                  type="number"
                  placeholder="Leave empty for no time limit"
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(e.target.value)}
                  min="1"
                />
                
                <Input
                  label="Cover Image URL"
                  placeholder="URL to an image for your quiz (optional)"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                />
                
                <div className="flex items-center pt-6">
                  <input
                    id="isPublic"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                  />
                  <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-700">
                    Make this quiz public
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <h2 className="text-xl font-semibold mb-4">Questions</h2>
        
        {questions.map((question, questionIndex) => (
          <Card key={questionIndex} className="mb-6">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Question {questionIndex + 1}</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => removeQuestion(questionIndex)}
                  leftIcon={<Trash2 size={16} />}
                  className="text-red-500 hover:text-red-700"
                  disabled={questions.length <= 1}
                >
                  Remove
                </Button>
              </div>
              
              <div className="space-y-4 mb-6">
                <Input
                  label="Question Text *"
                  placeholder="Enter your question"
                  value={question.text}
                  onChange={(e) => handleQuestionChange(questionIndex, 'text', e.target.value)}
                  fullWidth
                  required
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Question Type
                    </label>
                    <select
                      className="w-full rounded-md border border-input p-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={question.type}
                      onChange={(e) => handleQuestionTypeChange(questionIndex, e.target.value as QuestionType)}
                    >
                      <option value="multiple-choice">Multiple Choice</option>
                      <option value="true-false">True/False</option>
                      <option value="image">Image-based</option>
                    </select>
                  </div>
                  
                  <Input
                    label="Points"
                    type="number"
                    placeholder="How many points is this question worth?"
                    value={question.points.toString()}
                    onChange={(e) => handleQuestionChange(questionIndex, 'points', parseInt(e.target.value) || 10)}
                    min="1"
                  />
                  
                  {(question.type === 'image') && (
                    <Input
                      label="Image URL"
                      placeholder="URL to an image for this question"
                      value={question.imageUrl || ''}
                      onChange={(e) => handleQuestionChange(questionIndex, 'imageUrl', e.target.value)}
                      fullWidth
                    />
                  )}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Answer Options
                  </label>
                  {question.type !== 'true-false' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addOption(questionIndex)}
                      leftIcon={<PlusCircle size={16} />}
                    >
                      Add Option
                    </Button>
                  )}
                </div>
                
                <div className="space-y-3">
                  {question.options.map((option, optionIndex) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <div className="flex-1">
                        <div className="flex items-center border rounded-md overflow-hidden">
                          <div className="flex items-center pl-3">
                            <input
                              type="radio"
                              name={`correct-${questionIndex}`}
                              className="h-4 w-4 text-primary focus:ring-primary"
                              checked={option.isCorrect}
                              onChange={() => handleOptionChange(questionIndex, optionIndex, 'isCorrect', true)}
                            />
                          </div>
                          <input
                            className="w-full p-2 border-0 focus:ring-0 focus:outline-none"
                            placeholder={`Option ${optionIndex + 1}`}
                            value={option.text}
                            onChange={(e) => handleOptionChange(questionIndex, optionIndex, 'text', e.target.value)}
                            required
                          />
                          {question.type !== 'true-false' && question.options.length > 2 && (
                            <button
                              type="button"
                              className="p-2 text-gray-400 hover:text-red-500"
                              onClick={() => removeOption(questionIndex, optionIndex)}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Explanation (shown after answering)
                </label>
                <textarea
                  className="w-full rounded-md border border-input p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  rows={2}
                  placeholder="Explain why the correct answer is right (optional)"
                  value={question.explanation || ''}
                  onChange={(e) => handleQuestionChange(questionIndex, 'explanation', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
        
        <div className="flex justify-between mb-8">
          <Button
            type="button"
            variant="outline"
            onClick={addQuestion}
            leftIcon={<PlusCircle size={18} />}
          >
            Add Question
          </Button>
          
          <Button
            type="submit"
            isLoading={isLoading}
            leftIcon={<Save size={18} />}
          >
            Save Quiz
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuizCreator;