import React, { useState } from 'react';
import { Question, QuestionOption } from '../../types';
import { Card, CardContent } from '../common/Card';
import Button from '../common/Button';
import { CheckCircle, XCircle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  onAnswer: (selectedOption: QuestionOption) => void;
  showFeedback: boolean;
  selectedOption: QuestionOption | null;
  isLastQuestion: boolean;
  onNext: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswer,
  showFeedback,
  selectedOption,
  isLastQuestion,
  onNext,
}) => {
  const handleOptionSelect = (option: QuestionOption) => {
    if (showFeedback) return; // Prevent selecting after answer is revealed
    onAnswer(option);
  };

  return (
    <Card className="w-full max-w-3xl">
      <CardContent className="p-6">
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-2">Question</p>
          <h3 className="text-xl font-medium">{question.text}</h3>
          
          {question.imageUrl && (
            <div className="mt-4">
              <img 
                src={question.imageUrl} 
                alt="Question"
                className="max-h-60 rounded-lg mx-auto object-contain"
              />
            </div>
          )}
        </div>
        
        <div className="space-y-3">
          {question.options.map((option) => (
            <div
              key={option.id}
              onClick={() => handleOptionSelect(option)}
              className={`
                p-4 rounded-lg border transition-colors cursor-pointer
                ${
                  selectedOption?.id === option.id
                    ? showFeedback
                      ? option.isCorrect
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                      : 'bg-primary/10 border-primary'
                    : showFeedback && option.isCorrect
                    ? 'bg-green-50 border-green-200'
                    : 'bg-white border-gray-200 hover:border-primary/50'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span>{option.text}</span>
                {showFeedback && (
                  option.isCorrect ? (
                    <CheckCircle className="text-green-500" size={20} />
                  ) : selectedOption?.id === option.id ? (
                    <XCircle className="text-red-500" size={20} />
                  ) : null
                )}
              </div>
            </div>
          ))}
        </div>
        
        {showFeedback && question.explanation && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm font-medium text-blue-800 mb-1">Explanation</p>
            <p className="text-sm text-blue-700">{question.explanation}</p>
          </div>
        )}
        
        {showFeedback && (
          <div className="mt-6 flex justify-center">
            <Button onClick={onNext}>
              {isLastQuestion ? 'See Results' : 'Next Question'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuestionCard;