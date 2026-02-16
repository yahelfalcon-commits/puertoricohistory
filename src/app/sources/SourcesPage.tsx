// ============================================================================
// SOURCES PAGE - Primary sources archive
// ============================================================================

import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { events, citations, getEraById, themeLabels } from '@/data';
import { FileText, ExternalLink, Quote } from 'lucide-react';

export function SourcesPage() {
  // Get all events with primary sources
  const eventsWithPrimarySources = events.filter(e => e.primarySource);

  // Group by era
  const sourcesByEra = new Map<string, typeof eventsWithPrimarySources>();
  eventsWithPrimarySources.forEach(event => {
    if (!sourcesByEra.has(event.era)) {
      sourcesByEra.set(event.era, []);
    }
    sourcesByEra.get(event.era)!.push(event);
  });

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Primary Sources</h1>
          <p className="text-muted-foreground max-w-2xl">
            Explore excerpts from historical documents, laws, speeches, and other primary sources 
            that shaped Puerto Rico's history. All excerpts are provided within fair use limits 
            with links to full documents.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Quote className="h-5 w-5" />
              About Primary Sources
            </h2>
            <p className="text-muted-foreground mb-4">
              Primary sources are original documents or artifacts created during the time period 
              being studied. They provide direct evidence about historical events and perspectives.
            </p>
            <p className="text-muted-foreground">
              This collection includes excerpts from treaties, legislation, speeches, letters, 
              and other documents related to Puerto Rico's history. Excerpts are limited to 
              what is necessary for educational purposes, with full documents linked where available.
            </p>
          </CardContent>
        </Card>

        {/* Sources by Era */}
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList>
            <TabsTrigger value="all">All Sources ({eventsWithPrimarySources.length})</TabsTrigger>
            {Array.from(sourcesByEra.keys()).map(eraId => {
              const era = getEraById(eraId);
              return (
                <TabsTrigger key={eraId} value={eraId}>
                  {era?.name.split(':')[0]}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {eventsWithPrimarySources.map(event => (
              <SourceCard key={event.id} event={event} />
            ))}
          </TabsContent>

          {Array.from(sourcesByEra.entries()).map(([eraId, eraEvents]) => (
            <TabsContent key={eraId} value={eraId} className="space-y-6">
              {eraEvents.map(event => (
                <SourceCard key={event.id} event={event} />
              ))}
            </TabsContent>
          ))}
        </Tabs>

        {/* Full Citations List */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">All Sources & References</h2>
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4">
                All factual claims on this website are supported by citations to authoritative sources. 
                Below is a complete list of sources used throughout the site.
              </p>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {Object.values(citations).map(citation => (
                  <div key={citation.id} className="p-3 bg-muted rounded-lg text-sm">
                    <p className="font-medium">{citation.title}</p>
                    <p className="text-muted-foreground">
                      {citation.author}, {citation.year}
                      {citation.publisher && ` • ${citation.publisher}`}
                    </p>
                    <a 
                      href={citation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      View source <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

function SourceCard({ event }: { event: typeof events[0] }) {
  if (!event.primarySource) return null;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Document Info */}
          <div className="md:w-1/3">
            <Badge variant="secondary" className="mb-2">
              {event.date}
            </Badge>
            <h3 className="font-semibold text-lg mb-2">
              <Link to={`/event/${event.id}`} className="hover:text-primary transition-colors">
                {event.title}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {event.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {event.themes.map(theme => (
                <Badge key={theme} variant="outline" className="text-xs">
                  {themeLabels[theme]}
                </Badge>
              ))}
            </div>
          </div>

          {/* Excerpt */}
          <div className="md:w-2/3">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Primary Source
              </p>
              <blockquote className="border-l-4 border-primary pl-4 italic mb-4">
                "{event.primarySource.excerpt}"
              </blockquote>
              <p className="text-sm text-muted-foreground">
                — {event.primarySource.title}, {event.primarySource.source} ({event.primarySource.year})
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <a 
                  href={event.primarySource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4 mr-1" />
                  View Full Document <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
