import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Lightbulb } from 'lucide-react';
import { Question, categoryInfo } from '@/data/ikigaiQuestions';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onNext: (answer: string) => void;
  onBack: () => void;
  initialAnswer?: string;
}

export function QuestionCard({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onNext, 
  onBack,
  initialAnswer = ''
}: QuestionCardProps) {
  const [answer, setAnswer] = useState(initialAnswer);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const category = categoryInfo[question.category];

  const handleSuggestionClick = (suggestion: string) => {
    const currentAnswers = answer.split('\n').filter(a => a.trim());
    if (!currentAnswers.includes(suggestion)) {
      const newAnswer = currentAnswers.length > 0 
        ? `${answer}\n${suggestion}` 
        : suggestion;
      setAnswer(newAnswer);
    }
  };

  const handleNext = () => {
    if (answer.trim()) {
      onNext(answer);
      setAnswer('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-amber-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-6" data-testid="question-card">
        {/* Progress indicator */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Question {currentIndex + 1} of {totalQuestions}</span>
            <span className="font-medium">{Math.round(((currentIndex + 1) / totalQuestions) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500 transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Category Header */}
          <div className={`${category.color} border-b p-6`}>
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-3xl">{category.icon}</span>
              <h2 className={`text-2xl font-bold ${category.textColor}`}>
                {category.title}
              </h2>
            </div>
            <p className="text-sm text-gray-700">{category.description}</p>
          </div>

          {/* Question Content */}
          <div className="p-8 space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {question.question}
              </h3>
              <p className="text-gray-600">{question.description}</p>
            </div>

            {/* Answer Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Answer
              </label>
              <Textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your thoughts here... (one per line for multiple items)"
                className="min-h-[150px] text-base"
                data-testid="answer-input"
              />
            </div>

            {/* Suggestions */}
            <div>
              <button
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 mb-3"
              >
                <Lightbulb className="h-4 w-4" />
                <span>{showSuggestions ? 'Hide' : 'Show'} Suggestions</span>
              </button>

              {showSuggestions && (
                <div className="flex flex-wrap gap-2">
                  {question.suggestions.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-gray-100 transition-colors text-sm py-1.5 px-3"
                      onClick={() => handleSuggestionClick(suggestion)}
                      data-testid={`suggestion-${index}`}
                    >
                      + {suggestion}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t bg-gray-50 p-6 flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              disabled={currentIndex === 0}
              data-testid="back-button"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!answer.trim()}
              className="bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500 hover:opacity-90 text-white"
              data-testid="next-button"
            >
              {currentIndex === totalQuestions - 1 ? 'Continue to Intersections' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
