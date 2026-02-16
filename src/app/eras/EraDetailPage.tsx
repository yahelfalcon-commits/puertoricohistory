// ============================================================================
// ERA DETAIL PAGE - Individual era page
// ============================================================================

import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getEraById, events, quizzes, themeLabels, getThemeColor } from '@/data';
import { ArrowLeft, Calendar, BookOpen, GraduationCap, ChevronRight, Star } from 'lucide-react';

export function EraDetailPage() {
  const { eraId } = useParams<{ eraId: string }>();
  const era = getEraById(eraId || '');

  if (!era) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Era Not Found</h1>
        <p className="text-muted-foreground mb-6">The era you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/eras">Back to Eras</Link>
        </Button>
      </div>
    );
  }

  const eraEvents = events.filter(e => e.era === era.id);
  const eraQuiz = quizzes.find(q => q.eraId === era.id);

  // Group events by theme
  const eventsByTheme = new Map<string, typeof eraEvents>();
  eraEvents.forEach(event => {
    event.themes.forEach(theme => {
      if (!eventsByTheme.has(theme)) {
        eventsByTheme.set(theme, []);
      }
      eventsByTheme.get(theme)!.push(event);
    });
  });

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Hero Header */}
      <div 
        className="text-white py-16"
        style={{ backgroundColor: era.color }}
      >
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 mb-6">
            <Link to="/eras"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Eras</Link>
          </Button>
          
          <h1 className="text-4xl font-bold mb-4">{era.name}</h1>
          <p className="text-xl opacity-90 mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {era.startYear}–{era.endYear}
          </p>
          <p className="text-lg opacity-80 max-w-3xl">
            {era.summary}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="events">Events ({eraEvents.length})</TabsTrigger>
            <TabsTrigger value="themes">Themes</TabsTrigger>
            <TabsTrigger value="quiz">Quiz</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">About This Era</h2>
                <p className="text-muted-foreground mb-6">
                  {era.summary}
                </p>

                <h3 className="font-semibold mb-3">Key Themes</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {era.keyThemes.map(theme => (
                    <Badge 
                      key={theme}
                      style={{ 
                        backgroundColor: `${getThemeColor(theme)}20`,
                        color: getThemeColor(theme),
                      }}
                    >
                      {themeLabels[theme]}
                    </Badge>
                  ))}
                </div>

                <h3 className="font-semibold mb-3">Statistics</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="text-2xl font-bold">{eraEvents.length}</p>
                    <p className="text-sm text-muted-foreground">Events</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="text-2xl font-bold">
                      {eraEvents.filter(e => e.impactScore === 5).length}
                    </p>
                    <p className="text-sm text-muted-foreground">Transformative</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="text-2xl font-bold">{era.keyThemes.length}</p>
                    <p className="text-sm text-muted-foreground">Themes</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Featured Events */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Featured Events</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {eraEvents
                  .filter(e => e.impactScore >= 4)
                  .slice(0, 4)
                  .map(event => (
                    <Link key={event.id} to={`/event/${event.id}`}>
                      <Card className="hover:shadow-md transition-shadow group h-full">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                            <Badge variant="outline">Impact: {event.impactScore}/5</Badge>
                          </div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {event.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                            {event.summary}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
              </div>
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <div className="space-y-4">
              {eraEvents
                .sort((a, b) => a.year - b.year)
                .map(event => (
                  <Link key={event.id} to={`/event/${event.id}`}>
                    <Card className="hover:shadow-md transition-shadow group">
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="md:w-32 flex-shrink-0">
                            <p className="font-semibold text-primary">{event.date}</p>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold group-hover:text-primary transition-colors">
                              {event.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {event.summary}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">Impact: {event.impactScore}/5</Badge>
                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </TabsContent>

          {/* Themes Tab */}
          <TabsContent value="themes">
            <div className="grid md:grid-cols-2 gap-6">
              {Array.from(eventsByTheme.entries()).map(([theme, themeEvents]) => (
                <Card key={theme}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getThemeColor(theme) }}
                      />
                      {themeLabels[theme]}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {themeEvents.length} events in this era
                    </p>
                    <div className="space-y-2">
                      {themeEvents
                        .sort((a, b) => b.impactScore - a.impactScore)
                        .slice(0, 3)
                        .map(event => (
                          <Link key={event.id} to={`/event/${event.id}`}>
                            <p className="text-sm hover:text-primary transition-colors">
                              {event.title}
                            </p>
                          </Link>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            {eraQuiz ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <GraduationCap className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2">Test Your Knowledge</h2>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    Take the {era.name} quiz to test your understanding of this era's 
                    key events, figures, and developments.
                  </p>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {eraQuiz.questions.length} questions
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      Era-specific content
                    </span>
                  </div>
                  <Button asChild size="lg">
                    <Link to={`/quiz/${eraQuiz.id}`}>
                      Start Quiz <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">No quiz available for this era.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
