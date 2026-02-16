// ============================================================================
// TIMELINE PAGE - Interactive timeline explorer
// ============================================================================

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { events, eras, themeLabels, getThemeColor, impactScoreLabels } from '@/data';
import { Search, Filter, Calendar, Star, ChevronRight, X } from 'lucide-react';
import type { Theme, EraId } from '@/types';

const themes: Theme[] = ['politics', 'economy', 'rights', 'disasters', 'migration', 'culture', 'federal-policy', 'military', 'labor'];

export function TimelinePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEras, setSelectedEras] = useState<EraId[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<Theme[]>([]);
  const [selectedImpactScores, setSelectedImpactScores] = useState<number[]>([]);
  const [yearRange, setYearRange] = useState<[number, number]>([1898, 2025]);
  const [sortBy, setSortBy] = useState<'chronological' | 'impact'>('chronological');
  const [_viewMode, _setViewMode] = useState<'list' | 'grid'>('list');

  // Filter events
  const filteredEvents = useMemo(() => {
    let result = events;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(e => 
        e.title.toLowerCase().includes(query) ||
        e.summary.toLowerCase().includes(query) ||
        e.content.toLowerCase().includes(query) ||
        e.people.some(p => p.toLowerCase().includes(query))
      );
    }

    // Era filter
    if (selectedEras.length > 0) {
      result = result.filter(e => selectedEras.includes(e.era));
    }

    // Theme filter
    if (selectedThemes.length > 0) {
      result = result.filter(e => selectedThemes.some(t => e.themes.includes(t)));
    }

    // Impact score filter
    if (selectedImpactScores.length > 0) {
      result = result.filter(e => selectedImpactScores.includes(e.impactScore));
    }

    // Year range filter
    result = result.filter(e => e.year >= yearRange[0] && e.year <= yearRange[1]);

    // Sort
    if (sortBy === 'chronological') {
      result = [...result].sort((a, b) => a.year - b.year);
    } else if (sortBy === 'impact') {
      result = [...result].sort((a, b) => b.impactScore - a.impactScore);
    }

    return result;
  }, [searchQuery, selectedEras, selectedThemes, selectedImpactScores, yearRange, sortBy]);

  // Group events by era for display
  const eventsByEra = useMemo(() => {
    const grouped = new Map<string, typeof filteredEvents>();
    filteredEvents.forEach(event => {
      if (!grouped.has(event.era)) {
        grouped.set(event.era, []);
      }
      grouped.get(event.era)!.push(event);
    });
    return grouped;
  }, [filteredEvents]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedEras([]);
    setSelectedThemes([]);
    setSelectedImpactScores([]);
    setYearRange([1898, 2025]);
  };

  const hasActiveFilters = searchQuery || selectedEras.length > 0 || selectedThemes.length > 0 || 
    selectedImpactScores.length > 0 || yearRange[0] !== 1898 || yearRange[1] !== 2025;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Timeline Explorer</h1>
          <p className="text-muted-foreground">
            Browse {events.length} historical events from 1898 to the present.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="w-full"
                >
                  <X className="h-4 w-4 mr-2" /> Clear all filters
                </Button>
              )}

              <Accordion type="multiple" defaultValue={['eras', 'themes', 'impact']}>
                {/* Era Filter */}
                <AccordionItem value="eras">
                  <AccordionTrigger>
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> Eras
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {eras.map(era => (
                        <div key={era.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={era.id}
                            checked={selectedEras.includes(era.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedEras([...selectedEras, era.id]);
                              } else {
                                setSelectedEras(selectedEras.filter(e => e !== era.id));
                              }
                            }}
                          />
                          <Label htmlFor={era.id} className="text-sm cursor-pointer">
                            {era.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Theme Filter */}
                <AccordionItem value="themes">
                  <AccordionTrigger>
                    <span className="flex items-center gap-2">
                      <Filter className="h-4 w-4" /> Themes
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {themes.map(theme => (
                        <div key={theme} className="flex items-center space-x-2">
                          <Checkbox
                            id={theme}
                            checked={selectedThemes.includes(theme)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedThemes([...selectedThemes, theme]);
                              } else {
                                setSelectedThemes(selectedThemes.filter(t => t !== theme));
                              }
                            }}
                          />
                          <Label htmlFor={theme} className="text-sm cursor-pointer flex items-center gap-2">
                            <span 
                              className="w-2 h-2 rounded-full" 
                              style={{ backgroundColor: getThemeColor(theme) }}
                            />
                            {themeLabels[theme]}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Impact Score Filter */}
                <AccordionItem value="impact">
                  <AccordionTrigger>
                    <span className="flex items-center gap-2">
                      <Star className="h-4 w-4" /> Impact Score
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map(score => (
                        <div key={score} className="flex items-center space-x-2">
                          <Checkbox
                            id={`impact-${score}`}
                            checked={selectedImpactScores.includes(score)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedImpactScores([...selectedImpactScores, score]);
                              } else {
                                setSelectedImpactScores(selectedImpactScores.filter(s => s !== score));
                              }
                            }}
                          />
                          <Label htmlFor={`impact-${score}`} className="text-sm cursor-pointer">
                            {score}/5 - {impactScoreLabels[score as keyof typeof impactScoreLabels]}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Year Range */}
                <AccordionItem value="year">
                  <AccordionTrigger>Year Range</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span>{yearRange[0]}</span>
                        <span>{yearRange[1]}</span>
                      </div>
                      <Slider
                        value={yearRange}
                        onValueChange={(value) => setYearRange(value as [number, number])}
                        min={1898}
                        max={2025}
                        step={1}
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredEvents.length} of {events.length} events
              </p>
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chronological">Chronological</SelectItem>
                    <SelectItem value="impact">Impact Score</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Events List */}
            {filteredEvents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No events match your filters.</p>
                  <Button variant="outline" onClick={clearFilters} className="mt-4">
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-8">
                {Array.from(eventsByEra.entries()).map(([eraId, eraEvents]) => {
                  const era = eras.find(e => e.id === eraId);
                  if (!era) return null;

                  return (
                    <div key={eraId}>
                      <div 
                        className="flex items-center gap-4 mb-4"
                        style={{ borderLeft: `4px solid ${era.color}`, paddingLeft: '1rem' }}
                      >
                        <h2 className="text-xl font-bold">{era.name}</h2>
                        <span className="text-sm text-muted-foreground">
                          {era.startYear}–{era.endYear}
                        </span>
                      </div>

                      <div className="space-y-4">
                        {eraEvents.map((event) => (
                          <Link key={event.id} to={`/event/${event.id}`}>
                            <Card className="hover:shadow-md transition-shadow group">
                              <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row md:items-start gap-4">
                                  {/* Date */}
                                  <div className="md:w-32 flex-shrink-0">
                                    <p className="font-semibold text-primary">{event.date}</p>
                                  </div>

                                  {/* Content */}
                                  <div className="flex-1">
                                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors mb-2">
                                      {event.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                      {event.summary}
                                    </p>
                                    
                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2">
                                      {event.themes.map(theme => (
                                        <Badge 
                                          key={theme} 
                                          variant="secondary"
                                          className="text-xs"
                                          style={{ 
                                            backgroundColor: `${getThemeColor(theme)}20`,
                                            color: getThemeColor(theme),
                                            borderColor: getThemeColor(theme),
                                          }}
                                        >
                                          {themeLabels[theme]}
                                        </Badge>
                                      ))}
                                      <Badge variant="outline" className="text-xs">
                                        Impact: {event.impactScore}/5
                                      </Badge>
                                    </div>
                                  </div>

                                  {/* Arrow */}
                                  <ChevronRight className="h-5 w-5 text-muted-foreground hidden md:block group-hover:translate-x-1 transition-transform" />
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
