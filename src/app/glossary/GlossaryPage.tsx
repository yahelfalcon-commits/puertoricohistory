// ============================================================================
// GLOSSARY PAGE - Key terms and definitions
// ============================================================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { glossaryTerms, searchGlossary } from '@/data';
import { Citation } from '@/components/citations/Citation';
import { Search, BookOpen } from 'lucide-react';

export function GlossaryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const filteredTerms = searchQuery 
    ? searchGlossary(searchQuery)
    : selectedLetter
    ? glossaryTerms.filter(t => t.term.toLowerCase().startsWith(selectedLetter.toLowerCase()))
    : glossaryTerms;

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Glossary</h1>
          <p className="text-muted-foreground max-w-2xl">
            Key terms and concepts in Puerto Rico's political and social history, 
            with definitions and citations to authoritative sources.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search terms..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedLetter(null);
                  }}
                  className="pl-10"
                />
              </div>

              {/* Alphabet Filter */}
              {!searchQuery && (
                <div>
                  <h3 className="font-semibold mb-3 text-sm">Browse by Letter</h3>
                  <div className="flex flex-wrap gap-1">
                    {alphabet.map(letter => {
                      const hasTerms = glossaryTerms.some(t => 
                        t.term.toLowerCase().startsWith(letter.toLowerCase())
                      );
                      return (
                        <button
                          key={letter}
                          onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
                          disabled={!hasTerms}
                          className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                            selectedLetter === letter
                              ? 'bg-primary text-primary-foreground'
                              : hasTerms
                              ? 'bg-muted hover:bg-muted/80'
                              : 'bg-muted/50 text-muted-foreground cursor-not-allowed'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4 inline mr-1" />
                  {glossaryTerms.length} terms defined
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {filteredTerms.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No terms match your search.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredTerms.map(term => (
                  <Card key={term.id} id={term.id}>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3">{term.term}</h3>
                      <p className="text-muted-foreground mb-4">{term.definition}</p>
                      
                      {/* Related Terms */}
                      {term.relatedTerms && term.relatedTerms.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Related Terms:</p>
                          <div className="flex flex-wrap gap-2">
                            {term.relatedTerms.map(relatedId => {
                              const related = glossaryTerms.find(t => t.id === relatedId);
                              if (!related) return null;
                              return (
                                <Badge key={relatedId} variant="secondary">
                                  <Link to={`/glossary#${relatedId}`} className="hover:underline">
                                    {related.term}
                                  </Link>
                                </Badge>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Citations */}
                      {term.citations && term.citations.length > 0 && (
                        <div className="flex flex-wrap gap-2 items-center text-sm">
                          <span className="text-muted-foreground">Sources:</span>
                          {term.citations.map(citationId => (
                            <Citation key={citationId} id={citationId} />
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
