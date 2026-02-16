// ============================================================================
// EVENT DETAIL PAGE - Individual event page
// ============================================================================

import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getEventById, getEraById, themeLabels, getThemeColor } from '@/data';
import { Footnotes, CiteThisSection } from '@/components/citations/Footnotes';
import { Calendar, MapPin, Users, Building2, ArrowLeft, ExternalLink } from 'lucide-react';

export function EventDetailPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const event = getEventById(eventId || '');

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
        <p className="text-muted-foreground mb-6">The event you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/timeline">Back to Timeline</Link>
        </Button>
      </div>
    );
  }

  const era = getEraById(event.era);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Breadcrumb */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link to="/timeline" className="hover:text-foreground">Timeline</Link>
            <span>/</span>
            <span className="text-foreground">{event.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Button asChild variant="ghost" className="mb-4">
              <Link to="/timeline"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Timeline</Link>
            </Button>

            <article className="bg-card rounded-lg shadow-sm">
              {/* Header */}
              <div className="p-6 border-b">
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.themes.map(theme => (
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
                  <Badge variant="outline">Impact: {event.impactScore}/5</Badge>
                </div>

                <h1 className="text-3xl font-bold mb-4">{event.title}</h1>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {event.date}
                  </span>
                  {event.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-lg text-muted-foreground mb-6">
                  {event.summary}
                </p>

                <Separator className="my-6" />

                <div className="prose dark:prose-invert max-w-none">
                  {event.content.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>

                {/* Primary Source */}
                {event.primarySource && (
                  <div className="mt-8 p-6 bg-muted rounded-lg">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Primary Source
                    </h3>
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
                        View Full Document <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </div>
                )}

                {/* Footnotes */}
                <Footnotes citationIds={event.citations} />

                {/* Cite This Section */}
                <CiteThisSection 
                  title={event.title}
                  url={typeof window !== 'undefined' ? window.location.href : ''}
                />
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Era Info */}
            {era && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Era</CardTitle>
                </CardHeader>
                <CardContent>
                  <Link to={`/eras/${era.id}`}>
                    <div 
                      className="p-4 rounded-lg text-white"
                      style={{ backgroundColor: era.color }}
                    >
                      <p className="font-semibold">{era.name}</p>
                      <p className="text-sm opacity-90">{era.startYear}–{era.endYear}</p>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* People */}
            {event.people.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Users className="h-4 w-4" /> Key Figures
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {event.people.map(person => (
                      <li key={person} className="text-sm">
                        <Link 
                          to={`/timeline?person=${encodeURIComponent(person)}`}
                          className="hover:text-primary transition-colors"
                        >
                          {person}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Institutions */}
            {event.institutions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Building2 className="h-4 w-4" /> Institutions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {event.institutions.map(inst => (
                      <li key={inst} className="text-sm text-muted-foreground">
                        {inst}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Related Events */}
            {event.relatedEvents && event.relatedEvents.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Related Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {event.relatedEvents.map(relatedId => {
                      const relatedEvent = getEventById(relatedId);
                      if (!relatedEvent) return null;
                      return (
                        <li key={relatedId}>
                          <Link 
                            to={`/event/${relatedId}`}
                            className="text-sm hover:text-primary transition-colors"
                          >
                            {relatedEvent.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
