// ============================================================================
// ERAS PAGE - Overview of all historical eras
// ============================================================================

import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { eras, events, themeLabels } from '@/data';
import { ArrowRight, Calendar, BookOpen } from 'lucide-react';

export function ErasPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Historical Eras</h1>
          <p className="text-muted-foreground max-w-2xl">
            Puerto Rico's modern history is divided into six distinct eras, each marked by 
            transformative events and shifting political landscapes.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Timeline Overview */}
        <div className="mb-12 overflow-x-auto">
          <div className="min-w-[800px] py-4">
            <div className="relative">
              {/* Timeline bar */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2" />
              
              {/* Era markers */}
              <div className="relative flex justify-between">
                {eras.map((era) => {
                  const eraEvents = events.filter(e => e.era === era.id);
                  return (
                    <div key={era.id} className="flex flex-col items-center">
                      <div 
                        className="w-4 h-4 rounded-full border-4 border-background"
                        style={{ backgroundColor: era.color }}
                      />
                      <div className="mt-4 text-center">
                        <p className="font-bold text-sm">{era.startYear}</p>
                        <p className="text-xs text-muted-foreground">{eraEvents.length} events</p>
                      </div>
                    </div>
                  );
                })}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full border-4 border-background bg-muted" />
                  <div className="mt-4 text-center">
                    <p className="font-bold text-sm">2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Era Cards */}
        <div className="space-y-8">
          {eras.map((era, idx) => {
            const eraEvents = events.filter(e => e.era === era.id);
            const keyEvents = eraEvents
              .sort((a, b) => b.impactScore - a.impactScore)
              .slice(0, 3);

            return (
              <Card key={era.id} className="overflow-hidden">
                <div 
                  className="h-2"
                  style={{ backgroundColor: era.color }}
                />
                <CardContent className="p-6">
                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Era Info */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-3 mb-4">
                        <div 
                          className="w-16 h-16 rounded-lg flex items-center justify-center text-white text-xl font-bold"
                          style={{ backgroundColor: era.color }}
                        >
                          {idx + 1}
                        </div>
                        <div>
                          <h2 className="text-xl font-bold">{era.name}</h2>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {era.startYear}–{era.endYear}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4">
                        {era.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {era.keyThemes.map(theme => (
                          <Badge key={theme} variant="secondary" className="text-xs">
                            {themeLabels[theme]}
                          </Badge>
                        ))}
                      </div>

                      <Button asChild>
                        <Link to={`/eras/${era.id}`}>
                          Explore Era <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    </div>

                    {/* Key Events */}
                    <div className="lg:col-span-2">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        Key Events ({eraEvents.length} total)
                      </h3>
                      <div className="space-y-3">
                        {keyEvents.map(event => (
                          <Link key={event.id} to={`/event/${event.id}`}>
                            <div className="p-3 rounded-lg border hover:bg-muted transition-colors">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-medium text-sm">{event.title}</p>
                                  <p className="text-xs text-muted-foreground">{event.date}</p>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  Impact: {event.impactScore}/5
                                </Badge>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Compare Eras */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Compare Eras</h2>
          <p className="text-muted-foreground mb-6">
            See how different time periods compare in terms of key themes and developments.
          </p>
          <Button asChild variant="outline">
            <Link to="/compare">Compare Years</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
