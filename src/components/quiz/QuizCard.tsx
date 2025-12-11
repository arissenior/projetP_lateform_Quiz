import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Award } from 'lucide-react';
import { Quiz } from '../../types';
import { Card, CardContent, CardFooter } from '../common/Card';
import Badge from '../common/Badge';

interface QuizCardProps {
  quiz: Quiz;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz }) => {
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Determine badge variant based on difficulty
  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return <Badge variant="success">Easy</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'hard':
        return <Badge variant="danger">Hard</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <Link to={`/quiz/${quiz.id}`}>
      <Card className="h-full transition-all duration-200 hover:shadow-md hover:translate-y-[-2px]">
        <div className="relative">
          <img 
            src={quiz.coverImage || 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'} 
            alt={quiz.title}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            {getDifficultyBadge(quiz.difficulty)}
            <Badge variant="secondary">{quiz.category}</Badge>
          </div>
        </div>
        
        <CardContent className="pt-4">
          <h3 className="text-lg font-semibold line-clamp-2 mb-2">{quiz.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3 mb-3">{quiz.description}</p>
          
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <div className="flex items-center">
              <Clock size={16} className="mr-1" />
              <span>{quiz.timeLimit ? `${Math.floor(quiz.timeLimit / 60)} min` : 'No time limit'}</span>
            </div>
            <div className="flex items-center">
              <Award size={16} className="mr-1" />
              <span>{quiz.questionsCount} questions</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between text-sm text-gray-500 border-t">
          <div className="flex items-center">
            <Users size={16} className="mr-1" />
            <span>{quiz.playCount} plays</span>
          </div>
          <div>Updated {formatDate(quiz.updatedAt)}</div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default QuizCard;