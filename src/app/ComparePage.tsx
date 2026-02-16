// ============================================================================
// COMPARE PAGE - Compare two years side by side
// ============================================================================

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { eventsByYear, getEraByYear, themeLabels, type HistoricalEvent } from '@/data';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, Calendar, Scale } from 'lucide-react';

export function ComparePage() {
  const [year1, setYear1] = useState(1898);
  const [year2, setYear2] = useState(1952);

  const events1: HistoricalEvent[] = eventsByYear.get(year1) || [];
  const events2: HistoricalEvent[] = eventsByYear.get(year2) || [];
  const era1 = getEraByYear(year1);
  const era2 = getEraByYear(year2);

  const swapYears = () => {
    setYear1(year2);
    setYear2(year1);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Scale className="h-8 w-8" /> Compare Years
          </h1>
          <p className="text-muted-foreground">
            Select any two years to compare events, context, and historical significance.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Year Selectors */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-7 gap-4 items-center">
              {/* Year 1 */}
              <div className="md:col-span-3">
                <label className="text-sm font-medium mb-2 block">First Year</label>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-primary w-20">{year1}</span>
                  <Slider
                    value={[year1]}
                    onValueChange={(v) => setYear1(v[0])}
                    min={1898}
                    max={2025}
                    step={1}
                    className="flex-1"
                  />
                </div>
                {era1 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {era1.name}
                  </p>
                )}
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center">
                <Button variant="outline" size="icon" onClick={swapYears}>
                  <ArrowRightLeft className="h-4 w-4" />
                </Button>
              </div>

              {/* Year 2 */}
              <div className="md:col-span-3">
                <label className="text-sm font-medium mb-2 block">Second Year</label>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-primary w-20">{year2}</span>
                  <Slider
                    value={[year2]}
                    onValueChange={(v) => setYear2(v[0])}
                    min={1898}
                    max={2025}
                    step={1}
                    className="flex-1"
                  />
                </div>
                {era2 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {era2.name}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Year 1 Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: era1?.color || '#6B7280' }}
              >
                {year1}
              </div>
              <div>
                <h2 className="text-xl font-bold">{year1}</h2>
                {era1 && <p className="text-sm text-muted-foreground">{era1.name}</p>}
              </div>
            </div>

            {events1.length > 0 ? (
              <div className="space-y-4">
                {events1.map(event => (
                  <Link key={event.id} to={`/event/${event.id}`}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {event.summary}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {event.themes.map(theme => (
                            <Badge key={theme} variant="secondary" className="text-xs">
                              {themeLabels[theme]}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No major events recorded for {year1}.</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Year 2 Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: era2?.color || '#6B7280' }}
              >
                {year2}
              </div>
              <div>
                <h2 className="text-xl font-bold">{year2}</h2>
                {era2 && <p className="text-sm text-muted-foreground">{era2.name}</p>}
              </div>
            </div>

            {events2.length > 0 ? (
              <div className="space-y-4">
                {events2.map(event => (
                  <Link key={event.id} to={`/event/${event.id}`}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {event.summary}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {event.themes.map(theme => (
                            <Badge key={theme} variant="secondary" className="text-xs">
                              {themeLabels[theme]}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No major events recorded for {year2}.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Context */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Historical Context</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Comparing {year1} and {year2}—a span of {Math.abs(year2 - year1)} years. 
              {era1 && era2 && era1.id !== era2.id && (
                <> These years fall in different eras of Puerto Rico's history: {era1.name.split(':')[0]} 
                versus {era2.name.split(':')[0]}.</>
              )}
              {era1 && era2 && era1.id === era2.id && (
                <> Both years fall within the same era: {era1.name}.</>
              )}
            </p>
            <p className="text-muted-foreground mt-4">
              Use this comparison tool to understand how Puerto Rico changed over time, 
              identify patterns across eras, and explore the connections between historical events.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
