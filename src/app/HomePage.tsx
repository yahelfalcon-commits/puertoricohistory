// ============================================================================
// HOME PAGE - Landing page with hero and featured content
// ============================================================================

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { AdSlot, AffiliateCard } from '@/components/ads/AdSlot';
import { eras, events, themeLabels } from '@/data';
import { 
  ArrowRight, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  FileText,
  ChevronRight,
  History,
  Users,
  TrendingUp
} from 'lucide-react';

export function HomePage() {
  // Get featured events (highest impact score)
  const featuredEvents = events
    .filter(e => e.impactScore === 5)
    .slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('/images/puerto-rico-flag-pattern.svg')] opacity-5" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-white/20">
              Interactive Educational Resource
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Puerto Rico<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-blue-400">
                1898–Today
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              An interactive history of Puerto Rico's political and social journey 
              from the Spanish-American War to the present day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gap-2">
                <Link to="/timeline">
                  Explore Timeline <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 gap-2">
                <Link to="/quiz">
                  <GraduationCap className="h-4 w-4" /> Take a Quiz
                </Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold">{events.length}+</p>
                <p className="text-sm text-slate-400">Historical Events</p>
              </div>
              <div>
                <p className="text-3xl font-bold">6</p>
                <p className="text-sm text-slate-400">Historical Eras</p>
              </div>
              <div>
                <p className="text-3xl font-bold">125+</p>
                <p className="text-sm text-slate-400">Years of History</p>
              </div>
              <div>
                <p className="text-3xl font-bold">50+</p>
                <p className="text-sm text-slate-400">Primary Sources</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eras Overview */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Explore by Era</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Puerto Rico's modern history is divided into six distinct eras, 
              each marked by transformative events and shifting political landscapes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eras.map((era) => (
              <Link key={era.id} to={`/eras/${era.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div 
                      className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: era.color }}
                    >
                      {era.startYear}
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {era.name}
                    </CardTitle>
                    <CardDescription>
                      {era.startYear}–{era.endYear}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {era.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {era.keyThemes.slice(0, 3).map(theme => (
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
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Transformative Events</h2>
              <p className="text-muted-foreground max-w-xl">
                Key moments that fundamentally changed Puerto Rico's trajectory.
              </p>
            </div>
            <Button asChild variant="outline" className="hidden sm:flex">
              <Link to="/timeline">View All Events <ChevronRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <Link key={event.id} to={`/event/${event.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow group">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {event.summary}
                    </p>
                    <div className="flex items-center gap-2 mt-4">
                      <Badge variant="outline" className="text-xs">
                        Impact: {event.impactScore}/5
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button asChild variant="outline">
              <Link to="/timeline">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Interactive Learning</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Engage with Puerto Rico's history through multiple interactive features 
              designed for students, educators, and curious learners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <History className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Timeline Explorer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Browse events chronologically with filters for themes, eras, and impact.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/timeline">Explore Timeline</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <MapPin className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Interactive Map</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Visualize where key events took place across Puerto Rico and beyond.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/map">View Map</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Quizzes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Test your knowledge with era-specific quizzes and a mastery assessment.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/quiz">Take a Quiz</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Primary Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Read excerpts from historical documents, laws, and speeches.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/sources">Browse Sources</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Compare Years Feature */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-4">Compare Years</h2>
              <p className="text-muted-foreground mb-6">
                Select any two years to compare key indicators, major events, and historical context. 
                See how Puerto Rico changed across different time periods.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Compare economic and social indicators</span>
                </li>
                <li className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>See events side-by-side</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Track demographic changes</span>
                </li>
              </ul>
              <Button asChild>
                <Link to="/compare">Compare Years</Link>
              </Button>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-card border rounded-xl p-6 shadow-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-muted rounded-lg">
                    <p className="text-4xl font-bold text-primary">1898</p>
                    <p className="text-sm text-muted-foreground mt-2">Spanish-American War</p>
                    <p className="text-sm text-muted-foreground">Treaty of Paris</p>
                  </div>
                  <div className="text-center p-6 bg-muted rounded-lg">
                    <p className="text-4xl font-bold text-primary">1952</p>
                    <p className="text-sm text-muted-foreground mt-2">Commonwealth</p>
                    <p className="text-sm text-muted-foreground">Constitution</p>
                  </div>
                </div>
                <div className="mt-6 text-center text-sm text-muted-foreground">
                  Compare these years to see 54 years of transformation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar Ad + Newsletter */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Why Learn About Puerto Rico?</h2>
              <div className="prose dark:prose-invert max-w-none">
                <p>
                  Puerto Rico's history is American history. As a U.S. territory for over 125 years, 
                  the island's experience illuminates fundamental questions about democracy, citizenship, 
                  and the nature of the American republic.
                </p>
                <p>
                  From the Spanish-American War to Hurricane Maria, from Operation Bootstrap to PROMESA, 
                  Puerto Rico's journey reflects broader themes of colonialism, economic development, 
                  migration, and political self-determination.
                </p>
                <p>
                  Whether you're a student, educator, researcher, or simply curious, this resource 
                  provides authoritative, well-sourced information about one of the most complex and 
                  fascinating stories in American history.
                </p>
              </div>
              
              {/* Featured Book Affiliate */}
              <div className="mt-8">
                <h3 className="font-semibold mb-4">Recommended Reading</h3>
                <AffiliateCard
                  title="Puerto Rico: What Everyone Needs to Know"
                  author="Jorge Duany"
                  description="A comprehensive and accessible introduction to Puerto Rico's history, culture, politics, and current challenges."
                  category="book"
                  affiliateUrl="https://www.amazon.com/dp/0190648707"
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <AdSlot position="sidebar" size="rectangle" label="Sponsored" />
              
              <Card>
                <CardHeader>
                  <CardTitle>Stay Updated</CardTitle>
                  <CardDescription>
                    Get new content alerts and a free history cheatsheet.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <NewsletterForm variant="compact" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Exploring Today</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Dive into Puerto Rico's rich history with our interactive timeline, 
            quizzes, and comprehensive educational resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/timeline">Explore Timeline</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
              <Link to="/about">About This Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
