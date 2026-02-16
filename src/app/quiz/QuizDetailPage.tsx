// ============================================================================
// QUIZ DETAIL PAGE - Interactive quiz interface
// ============================================================================

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { getQuizById } from '@/data';
import { Citation } from '@/components/citations/Citation';
import { Check, X, ArrowRight, RotateCcw, Trophy, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

export function QuizDetailPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const quiz = getQuizById(quizId || '');

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!quiz) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Quiz Not Found</h1>
        <p className="text-muted-foreground mb-6">The quiz you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/quiz">Back to Quizzes</Link>
        </Button>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) {
      toast.error('Please select an answer');
      return;
    }

    setAnswers({ ...answers, [currentQuestion.id]: selectedAnswer });
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers({});
    setShowExplanation(false);
    setIsCompleted(false);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  // Results screen
  if (isCompleted) {
    const score = calculateScore();
    const percentage = Math.round((score / quiz.questions.length) * 100);

    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <Button asChild variant="ghost" className="mb-6">
            <Link to="/quiz"><ChevronLeft className="h-4 w-4 mr-1" /> Back to Quizzes</Link>
          </Button>

          <Card>
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Trophy className="h-10 w-10 text-primary" />
              </div>

              <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
              <p className="text-muted-foreground mb-6">
                You scored {score} out of {quiz.questions.length}
              </p>

              <div className="mb-8">
                <div className="text-5xl font-bold text-primary mb-2">
                  {percentage}%
                </div>
                <Progress value={percentage} className="h-3" />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleRestart} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" /> Retake Quiz
                </Button>
                <Button asChild>
                  <Link to="/quiz">More Quizzes</Link>
                </Button>
              </div>

              {/* Review Answers */}
              <div className="mt-12 text-left">
                <h2 className="text-xl font-bold mb-4">Review Your Answers</h2>
                <div className="space-y-4">
                  {quiz.questions.map((q, index) => {
                    const userAnswer = answers[q.id];
                    const isCorrect = userAnswer === q.correctAnswer;

                    return (
                      <div key={q.id} className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                        <div className="flex items-start gap-3">
                          {isCorrect ? (
                            <Check className="h-5 w-5 text-green-600 mt-0.5" />
                          ) : (
                            <X className="h-5 w-5 text-red-600 mt-0.5" />
                          )}
                          <div>
                            <p className="font-medium mb-2">{index + 1}. {q.question}</p>
                            <p className="text-sm text-muted-foreground">
                              Your answer: {q.options[userAnswer]}
                            </p>
                            {!isCorrect && (
                              <p className="text-sm text-green-600 mt-1">
                                Correct answer: {q.options[q.correctAnswer]}
                              </p>
                            )}
                            <p className="text-sm mt-2">{q.explanation}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {q.citations.map(citationId => (
                                <Citation key={citationId} id={citationId} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Quiz question screen
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/quiz"><ChevronLeft className="h-4 w-4 mr-1" /> Back to Quizzes</Link>
        </Button>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardContent className="p-6">
            {/* Question */}
            <h2 className="text-xl font-semibold mb-6">
              {currentQuestion.question}
            </h2>

            {/* Answer Options */}
            {!showExplanation ? (
              <RadioGroup 
                value={selectedAnswer?.toString()} 
                onValueChange={(v) => setSelectedAnswer(parseInt(v))}
                className="space-y-3"
              >
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label 
                      htmlFor={`option-${index}`} 
                      className="flex-1 p-3 rounded-lg border cursor-pointer hover:bg-muted transition-colors"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            ) : (
              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border ${
                      index === currentQuestion.correctAnswer 
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200' 
                        : index === selectedAnswer && index !== currentQuestion.correctAnswer
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-200'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {index === currentQuestion.correctAnswer ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : index === selectedAnswer ? (
                        <X className="h-5 w-5 text-red-600" />
                      ) : (
                        <div className="w-5" />
                      )}
                      <span>{option}</span>
                    </div>
                  </div>
                ))}

                {/* Explanation */}
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-2">
                    {isCorrect ? 'Correct!' : 'Not quite right'}
                  </h3>
                  <p className="text-sm mb-3">{currentQuestion.explanation}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs text-muted-foreground">Sources:</span>
                    {currentQuestion.citations.map(citationId => (
                      <Citation key={citationId} id={citationId} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="mt-6">
              {!showExplanation ? (
                <Button onClick={handleSubmitAnswer} className="w-full">
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={handleNext} className="w-full">
                  {currentQuestionIndex < quiz.questions.length - 1 ? (
                    <>Next Question <ArrowRight className="h-4 w-4 ml-2" /></>
                  ) : (
                    'See Results'
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
