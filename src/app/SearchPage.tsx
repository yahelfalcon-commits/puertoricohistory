// ============================================================================
// SEARCH PAGE - Site-wide search results
// ============================================================================

import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { events, glossaryTerms, readingList, searchEvents, getEraById } from '@/data';
import { Search, Calendar, BookOpen, FileText, X } from 'lucide-react';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query });
    }
  };

  // Search results
  const eventResults = query ? searchEvents(query) : [];
  const glossaryResults = query ? glossaryTerms.filter(t => 
    t.term.toLowerCase().includes(query.toLowerCase()) ||
    t.definition.toLowerCase().includes(query.toLowerCase())
  ) : [];
  const readingResults = query ? readingList.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.author.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  ) : [];

  const totalResults = eventResults.length + glossaryResults.length + readingResults.length;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-4">Search</h1>
          <form onSubmit={handleSearch} className="max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search events, terms, books..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(''); setSearchParams({}); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!query ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Enter a search term to find content across the site.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            <p className="text-muted-foreground mb-6">
              {totalResults} results for "{query}"
            </p>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList>
                <TabsTrigger value="all">
                  All ({totalResults})
                </TabsTrigger>
                <TabsTrigger value="events">
                  <Calendar className="h-4 w-4 mr-1" /> Events ({eventResults.length})
                </TabsTrigger>
                <TabsTrigger value="glossary">
                  <FileText className="h-4 w-4 mr-1" /> Glossary ({glossaryResults.length})
                </TabsTrigger>
                <TabsTrigger value="reading">
                  <BookOpen className="h-4 w-4 mr-1" /> Reading ({readingResults.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                {eventResults.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Events</h2>
                    <div className="space-y-3">
                      {eventResults.slice(0, 3).map(event => (
                        <EventResult key={event.id} event={event} />
                      ))}
                    </div>
                    {eventResults.length > 3 && (
                      <Button variant="link" onClick={() => document.querySelector('[value="events"]')?.dispatchEvent(new Event('click'))}>
                        View all {eventResults.length} events
                      </Button>
                    )}
                  </div>
                )}

                {glossaryResults.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Glossary Terms</h2>
                    <div className="space-y-3">
                      {glossaryResults.slice(0, 3).map(term => (
                        <GlossaryResult key={term.id} term={term} />
                      ))}
                    </div>
                    {glossaryResults.length > 3 && (
                      <Button variant="link" onClick={() => document.querySelector('[value="glossary"]')?.dispatchEvent(new Event('click'))}>
                        View all {glossaryResults.length} terms
                      </Button>
                    )}
                  </div>
                )}

                {readingResults.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Reading List</h2>
                    <div className="space-y-3">
                      {readingResults.slice(0, 3).map(item => (
                        <ReadingResult key={item.id} item={item} />
                      ))}
                    </div>
                    {readingResults.length > 3 && (
                      <Button variant="link" onClick={() => document.querySelector('[value="reading"]')?.dispatchEvent(new Event('click'))}>
                        View all {readingResults.length} items
                      </Button>
                    )}
                  </div>
                )}

                {totalResults === 0 && (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-muted-foreground">No results found for "{query}"</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Try different keywords or browse the timeline and glossary.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="events" className="space-y-3">
                {eventResults.map(event => (
                  <EventResult key={event.id} event={event} />
                ))}
              </TabsContent>

              <TabsContent value="glossary" className="space-y-3">
                {glossaryResults.map(term => (
                  <GlossaryResult key={term.id} term={term} />
                ))}
              </TabsContent>

              <TabsContent value="reading" className="space-y-3">
                {readingResults.map(item => (
                  <ReadingResult key={item.id} item={item} />
                ))}
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}

function EventResult({ event }: { event: typeof events[0] }) {
  const era = getEraById(event.era);
  
  return (
    <Link to={`/event/${event.id}`}>
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <span className="text-sm text-muted-foreground md:w-28">{event.date}</span>
            <div className="flex-1">
              <h3 className="font-semibold">{event.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{event.summary}</p>
            </div>
            <div className="flex gap-2">
              {era && (
                <Badge variant="outline" style={{ borderColor: era.color, color: era.color }}>
                  {era.name.split(':')[0]}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function GlossaryResult({ term }: { term: typeof glossaryTerms[0] }) {
  return (
    <Link to={`/glossary#${term.id}`}>
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <h3 className="font-semibold">{term.term}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{term.definition}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

function ReadingResult({ item }: { item: typeof readingList[0] }) {
  const typeLabels = {
    book: 'Book',
    documentary: 'Documentary',
    course: 'Course',
    article: 'Article',
  };

  return (
    <a href={item.url || item.affiliateUrl} target="_blank" rel="noopener noreferrer">
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">by {item.author} ({item.year})</p>
              <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{item.description}</p>
            </div>
            <Badge>{typeLabels[item.type]}</Badge>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
