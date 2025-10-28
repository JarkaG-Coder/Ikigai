import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-amber-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full text-center space-y-8" data-testid="welcome-screen">
        {/* Hero Image */}
        <div className="relative w-48 h-48 mx-auto mb-6">
          <img 
            src="https://storage.googleapis.com/devlo-live-sessions-prod/chat_sessions/vivid-isle-5307/artifacts/screenshot_20251028_105150_03b205ba.png" 
            alt="Ikigai Concept" 
            className="w-full h-full object-cover rounded-full shadow-lg"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
            Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500">Ikigai</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light">
            Find the intersection of what you love, what you're good at, what the world needs, and what you can be paid for
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur rounded-2xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What is Ikigai?</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ikigai (生き甲斐) is a Japanese concept meaning "a reason for being." It's the sweet spot where your passions, talents, the world's needs, and economic opportunity converge. This interactive tool will guide you through discovering your own Ikigai in four simple steps.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-8">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 text-rose-600 font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Answer Questions</h3>
                <p className="text-sm text-gray-600">Explore each of the four core areas with guided questions</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Find Intersections</h3>
                <p className="text-sm text-gray-600">Discover your passion, mission, vocation, and profession</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 text-emerald-600 font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Identify Your Ikigai</h3>
                <p className="text-sm text-gray-600">See where all four circles meet to reveal your purpose</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600 font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Visualize & Save</h3>
                <p className="text-sm text-gray-600">Get a beautiful diagram of your complete Ikigai</p>
              </div>
            </div>
          </div>

          <Button 
            onClick={onStart} 
            size="lg" 
            className="bg-gradient-to-r from-rose-500 via-blue-500 to-amber-500 hover:opacity-90 text-white px-8 py-6 text-lg"
            data-testid="start-button"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 justify-center items-center text-sm text-gray-500">
          <span>⏱️ Takes about 10-15 minutes to complete</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center">
            <Sparkles className="h-4 w-4 mr-1 text-purple-500" />
            AI-powered personalized suggestions
          </span>
        </div>
      </div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>
  );
}
