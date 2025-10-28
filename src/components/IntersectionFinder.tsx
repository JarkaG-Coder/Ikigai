import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Sparkles, Lightbulb, Loader2 } from 'lucide-react';
import { intersectionInfo, categoryInfo, QuestionCategory } from '@/data/ikigaiQuestions';

interface IntersectionFinderProps {
  answers: Record<string, string>;
  onComplete: (intersections: Record<string, string>) => void;
  onBack: () => void;
}

type IntersectionType = 'passion' | 'mission' | 'vocation' | 'profession';

export function IntersectionFinder({ answers, onComplete, onBack }: IntersectionFinderProps) {
  const [currentIntersection, setCurrentIntersection] = useState<IntersectionType>('passion');
  const [intersectionAnswers, setIntersectionAnswers] = useState<Record<string, string>>({});
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);

  const intersectionOrder: IntersectionType[] = ['passion', 'mission', 'vocation', 'profession'];
  const currentIndex = intersectionOrder.indexOf(currentIntersection);
  const intersection = intersectionInfo[currentIntersection];

  // Get relevant answers from the four main categories
  const getRelevantAnswers = (categories: QuestionCategory[]) => {
    const relevantAnswers: string[] = [];
    Object.entries(answers).forEach(([questionId, answer]) => {
      const category = questionId.split('-')[0] as QuestionCategory;
      if (categories.includes(category)) {
        relevantAnswers.push(answer);
      }
    });
    return relevantAnswers;
  };

  const relevantAnswers = getRelevantAnswers(intersection.categories);

  // Fetch AI suggestions when intersection changes
  useEffect(() => {
    const fetchSuggestions = async () => {
      setLoadingSuggestions(true);
      setSuggestionsError(null);
      setSuggestions([]);
      
      try {
        const response = await fetch('/api/generate-suggestions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            answers,
            intersectionType: intersection.title,
            categories: intersection.categories,
          }),
        });

        const data = await response.json();
        
        if (!response.ok) {
          setSuggestionsError(data.error || 'Failed to generate suggestions');
        } else {
          setSuggestions(data.suggestions || []);
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestionsError('Failed to connect to suggestion service');
      } finally {
        setLoadingSuggestions(false);
      }
    };

    fetchSuggestions();
  }, [currentIntersection, answers, intersection.title, intersection.categories]);

  const handleSuggestionClick = (suggestion: string) => {
    const currentAnswer = intersectionAnswers[currentIntersection] || '';
    const currentLines = currentAnswer.split('\n').filter(l => l.trim());
    
    if (!currentLines.includes(suggestion)) {
      const newAnswer = currentLines.length > 0 
        ? `${currentAnswer}\n${suggestion}` 
        : suggestion;
      setIntersectionAnswers({ ...intersectionAnswers, [currentIntersection]: newAnswer });
    }
  };

  const handleNext = () => {
    const currentAnswer = intersectionAnswers[currentIntersection] || '';
    if (!currentAnswer.trim()) return;

    const newAnswers = { ...intersectionAnswers, [currentIntersection]: currentAnswer };
    setIntersectionAnswers(newAnswers);

    if (currentIndex < intersectionOrder.length - 1) {
      setCurrentIntersection(intersectionOrder[currentIndex + 1]);
    } else {
      onComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIntersection(intersectionOrder[currentIndex - 1]);
    } else {
      onBack();
    }
  };

  const handleAnswerChange = (value: string) => {
    setIntersectionAnswers({ ...intersectionAnswers, [currentIntersection]: value });
  };

  const getCategoryAnswers = (category: QuestionCategory) => {
    return Object.entries(answers)
      .filter(([id]) => id.startsWith(category))
      .map(([, answer]) => answer)
      .join('\n');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-amber-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-6" data-testid="intersection-finder">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Intersection {currentIndex + 1} of {intersectionOrder.length}</span>
            <span className="font-medium">Finding the Overlaps</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 via-orange-500 to-teal-500 transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / intersectionOrder.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Intersection Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className={`${intersection.color} border-b p-6`}>
            <div className="flex items-center space-x-3 mb-2">
              <Sparkles className={`h-8 w-8 ${intersection.textColor}`} />
              <h2 className={`text-2xl font-bold ${intersection.textColor}`}>
                {intersection.title}
              </h2>
            </div>
            <p className="text-sm text-gray-700">{intersection.description}</p>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-orange-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
                Your Relevant Answers
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {intersection.categories.map((cat) => (
                  <div key={cat} className="space-y-2">
                    <h4 className={`font-medium ${categoryInfo[cat].textColor} flex items-center text-sm`}>
                      <span className="mr-2">{categoryInfo[cat].icon}</span>
                      {categoryInfo[cat].title}
                    </h4>
                    <div className="bg-white rounded p-3 text-sm text-gray-700 max-h-32 overflow-y-auto border">
                      {getCategoryAnswers(cat).split('\n').map((line, i) => (
                        line.trim() && <div key={i} className="mb-1">• {line.trim()}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-2">
                What connects these two areas?
              </label>
              <p className="text-sm text-gray-600 mb-4">
                Look at the answers above and identify themes, activities, or ideas that appear in both circles. What emerges at their intersection?
              </p>
              <Textarea
                value={intersectionAnswers[currentIntersection] || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="For example: 'Teaching design to underserved communities' or 'Creating sustainable technology solutions'..."
                className="min-h-[120px] text-base"
                data-testid="intersection-input"
              />
            </div>

            {/* AI Suggestions */}
            <div>
              <button
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 mb-3"
                disabled={loadingSuggestions}
              >
                <Lightbulb className="h-4 w-4" />
                <span>{showSuggestions ? 'Hide' : 'Show'} AI Suggestions</span>
                {loadingSuggestions && <Loader2 className="h-4 w-4 animate-spin" />}
              </button>

              {showSuggestions && (
                <div>
                  {loadingSuggestions && (
                    <div className="flex items-center justify-center py-4 text-gray-500">
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      <span>Generating personalized suggestions...</span>
                    </div>
                  )}

                  {suggestionsError && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
                      <strong>⚠️ Note:</strong> {suggestionsError}
                      {suggestionsError.includes('API key') && (
                        <div className="mt-2">
                          <p>To enable AI suggestions:</p>
                          <ol className="list-decimal ml-5 mt-1">
                            <li>Click the settings icon (⚙️) in the top right</li>
                            <li>Go to "Secrets" tab</li>
                            <li>Add a secret with key: <code className="bg-amber-100 px-1 rounded">OPENAI_API_KEY</code></li>
                            <li>Paste your OpenAI API key as the value</li>
                          </ol>
                        </div>
                      )}
                    </div>
                  )}

                  {!loadingSuggestions && !suggestionsError && suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((suggestion, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-colors text-sm py-1.5 px-3"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          + {suggestion}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {!loadingSuggestions && !suggestionsError && suggestions.length === 0 && (
                    <p className="text-sm text-gray-500 italic">No suggestions available at the moment.</p>
                  )}
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>💡 Tip:</strong> Think about activities, roles, or projects that would satisfy both areas simultaneously. Be specific and authentic to your unique combination of answers.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t bg-gray-50 p-6 flex justify-between">
            <Button
              onClick={handleBack}
              variant="outline"
              data-testid="back-button"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!(intersectionAnswers[currentIntersection] || '').trim()}
              className="bg-gradient-to-r from-purple-500 via-orange-500 to-teal-500 hover:opacity-90 text-white"
              data-testid="next-button"
            >
              {currentIndex === intersectionOrder.length - 1 ? 'Create My Ikigai' : 'Next Intersection'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
