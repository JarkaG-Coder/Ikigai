import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Download, Share2, RefreshCw, Lightbulb, Loader2 } from 'lucide-react';
import { IkigaiDiagram } from './IkigaiDiagram';
import html2canvas from 'html2canvas';

interface FinalIkigaiProps {
  answers: Record<string, string>;
  intersections: Record<string, string>;
  onBack: () => void;
  onRestart: () => void;
}

export function FinalIkigai({ answers, intersections, onBack, onRestart }: FinalIkigaiProps) {
  const [ikigai, setIkigai] = useState('');
  const [showDiagram, setShowDiagram] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);

  // Fetch AI suggestions when component mounts
  useEffect(() => {
    const fetchSuggestions = async () => {
      setLoadingSuggestions(true);
      setSuggestionsError(null);
      setSuggestions([]);
      
      try {
        const response = await fetch('/api/generate-ikigai', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            intersections,
          }),
        });

        const data = await response.json();
        
        if (!response.ok) {
          setSuggestionsError(data.error || 'Failed to generate suggestions');
        } else {
          setSuggestions(data.suggestions || []);
        }
      } catch (error) {
        console.error('Error fetching Ikigai suggestions:', error);
        setSuggestionsError('Failed to connect to suggestion service');
      } finally {
        setLoadingSuggestions(false);
      }
    };

    fetchSuggestions();
  }, [intersections]);

  const handleSuggestionClick = (suggestion: string) => {
    setIkigai(suggestion);
  };

  const handleComplete = () => {
    if (ikigai.trim()) {
      setShowDiagram(true);
      // Scroll to diagram smoothly
      setTimeout(() => {
        document.getElementById('ikigai-diagram')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const handleDownload = async () => {
    const element = document.getElementById('ikigai-diagram');
    if (!element) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const link = document.createElement('a');
      link.download = 'my-ikigai.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to download image. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Ikigai',
          text: `I discovered my Ikigai: ${ikigai}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`My Ikigai: ${ikigai}\n\n${window.location.href}`);
      alert('Copied to clipboard!');
    }
  };

  if (showDiagram) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-amber-50 py-12 px-6">
        <div className="max-w-6xl mx-auto space-y-8" data-testid="final-result">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500">Ikigai</span> Journey
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Congratulations! You've discovered your purpose. Here's your complete Ikigai diagram.
            </p>
          </div>

          {/* Diagram */}
          <IkigaiDiagram
            answers={answers}
            intersections={intersections}
            ikigai={ikigai}
          />

          {/* Actions */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={handleDownload}
              disabled={isDownloading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
              data-testid="download-button"
            >
              <Download className="mr-2 h-4 w-4" />
              {isDownloading ? 'Generating...' : 'Download Image'}
            </Button>

            <Button
              onClick={handleShare}
              variant="outline"
              data-testid="share-button"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>

            <Button
              onClick={onRestart}
              variant="outline"
              data-testid="restart-button"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Start Over
            </Button>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What's Next?</h2>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Reflect Deeply</h3>
                  <p className="text-sm">Take time to sit with your Ikigai. Does it resonate? Does it excite you? Adjust if needed.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Set Small Goals</h3>
                  <p className="text-sm">Break down your Ikigai into actionable steps. What can you do this week to move closer to it?</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-semibold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Experiment and Iterate</h3>
                  <p className="text-sm">Try new activities related to your Ikigai. Be open to evolution—your purpose may grow with you.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-semibold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Share and Connect</h3>
                  <p className="text-sm">Discuss your Ikigai with trusted friends or mentors. Their insights might reveal new perspectives.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-8 border-t">
            <p>Built by <a href="https://devlo.ai" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">devlo</a></p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-amber-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-6" data-testid="ikigai-input">
        {/* Progress indicator */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Final Step</span>
            <span className="font-medium">Define Your Ikigai</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500 w-full" />
          </div>
        </div>

        {/* Ikigai Input Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-100 to-purple-100 border-b p-6">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-3xl">✨</span>
              <h2 className="text-2xl font-bold text-indigo-900">
                Your Ikigai - The Center of It All
              </h2>
            </div>
            <p className="text-sm text-gray-700">Where all four circles meet, your true purpose emerges.</p>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            {/* Review intersections */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Your Intersections</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3 border">
                  <h4 className="font-semibold text-purple-900 text-sm mb-1">💜 Passion</h4>
                  <p className="text-sm text-gray-700">{intersections.passion}</p>
                </div>
                <div className="bg-white rounded p-3 border">
                  <h4 className="font-semibold text-orange-900 text-sm mb-1">🧡 Mission</h4>
                  <p className="text-sm text-gray-700">{intersections.mission}</p>
                </div>
                <div className="bg-white rounded p-3 border">
                  <h4 className="font-semibold text-teal-900 text-sm mb-1">💚 Vocation</h4>
                  <p className="text-sm text-gray-700">{intersections.vocation}</p>
                </div>
                <div className="bg-white rounded p-3 border">
                  <h4 className="font-semibold text-indigo-900 text-sm mb-1">💙 Profession</h4>
                  <p className="text-sm text-gray-700">{intersections.profession}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-2">
                What connects ALL four areas?
              </label>
              <p className="text-sm text-gray-600 mb-4">
                Look for recurring themes across your passion, mission, vocation, and profession. What single concept, activity, or purpose unifies them all? This is your Ikigai—your reason for being.
              </p>
              <Textarea
                value={ikigai}
                onChange={(e) => setIkigai(e.target.value)}
                placeholder="For example: 'Empowering communities through sustainable design education' or 'Creating technology that connects people to nature and wellness'..."
                className="min-h-[150px] text-base"
                data-testid="ikigai-input"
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
                      <span>Generating personalized Ikigai suggestions...</span>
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
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600 mb-2">Click any suggestion to use it, or use it as inspiration:</p>
                      {suggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className="cursor-pointer hover:bg-indigo-50 border border-indigo-200 rounded-lg p-3 transition-all hover:shadow-md"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          <p className="text-base text-gray-800 font-medium">
                            ✨ {suggestion}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {!loadingSuggestions && !suggestionsError && suggestions.length === 0 && (
                    <p className="text-sm text-gray-500 italic">No suggestions available at the moment.</p>
                  )}
                </div>
              )}
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <p className="text-sm text-indigo-900">
                <strong>💡 Tip:</strong> Your Ikigai should feel authentic, energizing, and meaningful. It's okay if it takes time to articulate—this is a journey, not a destination. You can always refine it later.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t bg-gray-50 p-6 flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              data-testid="back-button"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <Button
              onClick={handleComplete}
              disabled={!ikigai.trim()}
              className="bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500 hover:opacity-90 text-white"
              data-testid="complete-button"
            >
              Complete Journey
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
