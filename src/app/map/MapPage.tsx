// ============================================================================
// MAP PAGE - Interactive map of Puerto Rico with event locations
// ============================================================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { events, themeLabels } from '@/data';
import { MapPin, Info } from 'lucide-react';

// Simplified SVG map of Puerto Rico with approximate locations
const locations = [
  { id: 'san-juan', name: 'San Juan', x: 75, y: 15, events: events.filter(e => e.location?.includes('San Juan')) },
  { id: 'ponce', name: 'Ponce', x: 35, y: 65, events: events.filter(e => e.location?.includes('Ponce')) },
  { id: 'mayaguez', name: 'Mayagüez', x: 10, y: 35, events: events.filter(e => e.location?.includes('Mayagüez')) },
  { id: 'arecibo', name: 'Arecibo', x: 55, y: 20, events: events.filter(e => e.location?.includes('Arecibo')) },
  { id: 'caguas', name: 'Caguas', x: 65, y: 30, events: events.filter(e => e.location?.includes('Caguas')) },
  { id: 'vieques', name: 'Vieques', x: 90, y: 45, events: events.filter(e => e.location?.includes('Vieques')) },
  { id: 'washington', name: 'Washington, D.C.', x: -10, y: -10, events: events.filter(e => e.location?.includes('Washington')) },
  { id: 'new-york', name: 'New York City', x: -10, y: -20, events: events.filter(e => e.location?.includes('New York')) },
  { id: 'paris', name: 'Paris', x: -10, y: -30, events: events.filter(e => e.location?.includes('Paris')) },
];

export function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof locations[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);



  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <MapPin className="h-8 w-8" /> Interactive Map
          </h1>
          <p className="text-muted-foreground">
            Explore where key events in Puerto Rico's history took place.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {/* Theme Filter */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Button 
                    variant={activeFilter === null ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setActiveFilter(null)}
                  >
                    All Events
                  </Button>
                  {['politics', 'economy', 'disasters', 'military'].map(theme => (
                    <Button
                      key={theme}
                      variant={activeFilter === theme ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveFilter(activeFilter === theme ? null : theme)}
                    >
                      {themeLabels[theme]}
                    </Button>
                  ))}
                </div>

                {/* SVG Map */}
                <div className="relative bg-blue-50 dark:bg-blue-950/30 rounded-lg overflow-hidden" style={{ paddingBottom: '60%' }}>
                  <svg 
                    viewBox="0 0 100 80" 
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    {/* Ocean background */}
                    <rect width="100" height="80" fill="currentColor" className="text-blue-100 dark:text-blue-900/30" />
                    
                    {/* Puerto Rico shape (simplified) */}
                    <path
                      d="M20,10 L80,5 L90,15 L85,40 L70,55 L50,70 L30,65 L15,50 L10,30 Z"
                      fill="currentColor"
                      className="text-green-200 dark:text-green-900/50"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                    
                    {/* Vieques */}
                    <ellipse cx="90" cy="45" rx="5" ry="8" 
                      fill="currentColor" 
                      className="text-green-200 dark:text-green-900/50" 
                    />
                    
                    {/* Culebra */}
                    <ellipse cx="92" cy="35" rx="2" ry="3" 
                      fill="currentColor" 
                      className="text-green-200 dark:text-green-900/50" 
                    />

                    {/* Location markers */}
                    {locations.map(loc => {
                      const hasEvents = loc.events.length > 0;
                      const hasFilteredEvents = loc.events.some(e => 
                        !activeFilter || e.themes.includes(activeFilter as any)
                      );
                      
                      if (!hasEvents) return null;
                      
                      return (
                        <g 
                          key={loc.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedLocation(loc)}
                        >
                          <circle
                            cx={loc.x}
                            cy={loc.y}
                            r={hasFilteredEvents ? 3 : 2}
                            fill={hasFilteredEvents ? 'currentColor' : '#9CA3AF'}
                            className={hasFilteredEvents ? 'text-primary' : ''}
                            stroke="white"
                            strokeWidth="0.5"
                          />
                          {hasFilteredEvents && (
                            <text
                              x={loc.x}
                              y={loc.y - 4}
                              textAnchor="middle"
                              fontSize="3"
                              fill="currentColor"
                              className="text-foreground"
                            >
                              {loc.name}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <p className="text-sm text-muted-foreground mt-4">
                  Click on a location to see events that occurred there. 
                  This is a simplified representation; not all events have specific location data.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            {selectedLocation ? (
              <Card>
                <CardHeader>
                  <CardTitle>{selectedLocation.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {selectedLocation.events.length} event(s) associated with this location
                  </p>
                  <div className="space-y-3">
                    {selectedLocation.events
                      .filter(e => !activeFilter || e.themes.includes(activeFilter as any))
                      .map(event => (
                        <Link key={event.id} to={`/event/${event.id}`}>
                          <div className="p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                            <p className="font-medium text-sm">{event.title}</p>
                          </div>
                        </Link>
                      ))}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full mt-4"
                    onClick={() => setSelectedLocation(null)}
                  >
                    Clear Selection
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Click on a location on the map to see events that occurred there.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Events Without Specific Location */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-sm">Island-Wide Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {events
                    .filter(e => !e.location || e.location === 'Puerto Rico')
                    .filter(e => !activeFilter || e.themes.includes(activeFilter as any))
                    .slice(0, 5)
                    .map(event => (
                      <Link key={event.id} to={`/event/${event.id}`}>
                        <div className="p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                          <p className="text-sm text-muted-foreground">{event.date}</p>
                          <p className="font-medium text-sm">{event.title}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Events by Location */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>All Events by Location</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {locations
                .filter(loc => loc.events.length > 0)
                .map(loc => (
                  <div key={loc.id} className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">{loc.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {loc.events.length} event(s)
                    </p>
                    <div className="space-y-2">
                      {loc.events.slice(0, 3).map(event => (
                        <Link key={event.id} to={`/event/${event.id}`}>
                          <p className="text-sm hover:text-primary transition-colors">
                            {event.title}
                          </p>
                        </Link>
                      ))}
                      {loc.events.length > 3 && (
                        <p className="text-sm text-muted-foreground">
                          +{loc.events.length - 3} more
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
