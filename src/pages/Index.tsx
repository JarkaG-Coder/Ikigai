import { useState, useEffect } from 'react';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { QuestionCard } from '@/components/QuestionCard';
import { IntersectionFinder } from '@/components/IntersectionFinder';
import { FinalIkigai } from '@/components/FinalIkigai';
import { questions } from '@/data/ikigaiQuestions';

type Stage = 'welcome' | 'questions' | 'intersections' | 'final';

export default function Index() {
  const [stage, setStage] = useState<Stage>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [intersections, setIntersections] = useState<Record<string, string>>({});

  // Reset scroll position on stage change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, currentQuestionIndex]);

  const handleStart = () => {
    setStage('questions');
    setCurrentQuestionIndex(0);
  };

  const handleAnswerQuestion = (answer: string) => {
    const questionId = questions[currentQuestionIndex].id;
    setAnswers({ ...answers, [questionId]: answer });

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStage('intersections');
    }
  };

  const handleBackFromQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      setStage('welcome');
    }
  };

  const handleBackFromIntersections = () => {
    setStage('questions');
    setCurrentQuestionIndex(questions.length - 1);
  };

  const handleCompleteIntersections = (intersectionAnswers: Record<string, string>) => {
    setIntersections(intersectionAnswers);
    setStage('final');
  };

  const handleBackFromFinal = () => {
    setStage('intersections');
  };

  const handleRestart = () => {
    setStage('welcome');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIntersections({});
  };

  return (
    <div className="min-h-screen">
      {stage === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}

      {stage === 'questions' && (
        <QuestionCard
          question={questions[currentQuestionIndex]}
          currentIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          onNext={handleAnswerQuestion}
          onBack={handleBackFromQuestion}
          initialAnswer={answers[questions[currentQuestionIndex].id] || ''}
        />
      )}

      {stage === 'intersections' && (
        <IntersectionFinder
          answers={answers}
          onComplete={handleCompleteIntersections}
          onBack={handleBackFromIntersections}
        />
      )}

      {stage === 'final' && (
        <FinalIkigai
          answers={answers}
          intersections={intersections}
          onBack={handleBackFromFinal}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
