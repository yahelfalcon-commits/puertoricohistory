// ============================================================================
// QUIZ PAGE - Quiz selection and overview
// ============================================================================

import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { quizzes, eras } from '@/data';
import { GraduationCap, Trophy, Clock, ChevronRight, Star, BookOpen } from 'lucide-react';

export function QuizPage() {
  const masteryQuiz = quizzes.find(q => q.isMasteryQuiz);
  const eraQuizzes = quizzes.filter(q => !q.isMasteryQuiz);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Test Your Knowledge</h1>
          <p className="text-muted-foreground">
            Challenge yourself with interactive quizzes covering each era of Puerto Rico's history.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mastery Quiz */}
        {masteryQuiz && (
          <section className="mb-12">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <Trophy className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <Badge className="mb-2">Ultimate Challenge</Badge>
                    <h2 className="text-2xl font-bold mb-2">{masteryQuiz.title}</h2>
                    <p className="text-muted-foreground mb-4">
                      Test your comprehensive knowledge of Puerto Rico's entire modern history 
                      from 1898 to the present. This quiz covers all eras and themes.
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {masteryQuiz.questions.length} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        All eras covered
                      </span>
                    </div>
                  </div>
                  <Button asChild size="lg">
                    <Link to={`/quiz/${masteryQuiz.id}`}>
                      Start Mastery Quiz <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Era Quizzes */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Era-Specific Quizzes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eraQuizzes.map((quiz) => {
              const era = eras.find(e => e.id === quiz.eraId);
              return (
                <Card key={quiz.id} className="hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div 
                      className="w-10 h-10 rounded-lg mb-3 flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: era?.color || '#6B7280' }}
                    >
                      {era?.startYear}
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {quiz.title}
                    </CardTitle>
                    <CardDescription>
                      {era?.startYear}–{era?.endYear}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {quiz.questions.length} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        ~{quiz.questions.length * 2} min
                      </span>
                    </div>
                    <Button asChild variant="outline" className="w-full">
                      <Link to={`/quiz/${quiz.id}`}>
                        Start Quiz <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">How the Quizzes Work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold mb-2">Answer Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Each quiz contains multiple-choice questions based on historical facts 
                  from our curated content.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-primary">2</span>
                </div>
                <h3 className="font-semibold mb-2">Learn from Explanations</h3>
                <p className="text-sm text-muted-foreground">
                  After each answer, read detailed explanations with citations to primary 
                  sources and scholarly works.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <h3 className="font-semibold mb-2">Track Your Progress</h3>
                <p className="text-sm text-muted-foreground">
                  See your score at the end and review questions you missed. Take quizzes 
                  multiple times to improve.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Study Tips */}
        <section className="mt-16">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Study Tips
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Review the timeline and era summaries before taking quizzes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Pay attention to the citations in explanations—they point to authoritative sources</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Use the glossary to understand key terms before quizzing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Take era quizzes before attempting the mastery quiz</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
