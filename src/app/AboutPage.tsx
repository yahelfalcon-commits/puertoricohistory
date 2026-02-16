// ============================================================================
// ABOUT PAGE - About the project
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { events } from '@/data';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, Globe, Mail, Heart } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">About This Project</h1>
          <p className="text-muted-foreground">
            An educational resource dedicated to making Puerto Rico's history accessible, 
            accurate, and engaging.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Mission */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground mb-4">
                  Puerto Rico History: 1898–Today is an interactive educational website designed 
                  to make the complex history of Puerto Rico accessible to students, educators, 
                  researchers, and anyone interested in understanding the island's political and 
                  social journey.
                </p>
                <p className="text-muted-foreground mb-4">
                  Our goal is to provide accurate, well-sourced information about Puerto Rico's 
                  history from the 1898 Spanish-American War to the present day. Every factual 
                  claim is supported by citations to authoritative sources, including government 
                  documents, academic works, and reputable publications.
                </p>
                <p className="text-muted-foreground">
                  We believe that understanding Puerto Rico's history is essential for understanding 
                  broader themes of colonialism, citizenship, democracy, and the American experience.
                </p>
              </CardContent>
            </Card>

            {/* What We Offer */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Interactive Timeline</h3>
                      <p className="text-sm text-muted-foreground">
                        Browse {events.length}+ historical events with filters by era, theme, and impact.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Educational Quizzes</h3>
                      <p className="text-sm text-muted-foreground">
                        Test your knowledge with era-specific quizzes and a comprehensive mastery quiz.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Primary Sources</h3>
                      <p className="text-sm text-muted-foreground">
                        Read excerpts from historical documents, treaties, and legislation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Comprehensive Glossary</h3>
                      <p className="text-sm text-muted-foreground">
                        Understand key terms and concepts with definitions and citations.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Curated Reading List</h3>
                      <p className="text-sm text-muted-foreground">
                        Discover books, documentaries, and courses for deeper learning.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium">Cite This Section</h3>
                      <p className="text-sm text-muted-foreground">
                        Every page includes properly formatted citations in APA, Chicago, and MLA formats.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Editorial Standards */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Editorial Standards</h2>
                <p className="text-muted-foreground mb-4">
                  We are committed to accuracy, objectivity, and transparency in all our content.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-primary mt-1" />
                    <span className="text-sm">
                      <strong>Sources:</strong> All factual claims are supported by citations to 
                      authoritative sources, including U.S. government documents, Puerto Rican 
                      government sources, academic publications, and reputable news organizations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Globe className="h-4 w-4 text-primary mt-1" />
                    <span className="text-sm">
                      <strong>Objectivity:</strong> We present multiple perspectives on controversial 
                      topics and distinguish between established facts and interpretations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1" />
                    <span className="text-sm">
                      <strong>Review:</strong> Content is reviewed for accuracy and updated as new 
                      information becomes available.
                    </span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="mt-4">
                  <Link to="/citation-policy">Read Our Citation Policy</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Mail className="h-5 w-5" /> Contact Us
                </h2>
                <p className="text-muted-foreground mb-4">
                  Have questions, suggestions, or corrections? We'd love to hear from you.
                </p>
                <p className="text-sm">
                  Email: <a href="mailto:contact@puertoricohistory.org" className="text-primary hover:underline">contact@puertoricohistory.org</a>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>By the Numbers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Historical Events</span>
                    <span className="font-semibold">{events.length}+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Eras Covered</span>
                    <span className="font-semibold">6</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Years of History</span>
                    <span className="font-semibold">125+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quizzes</span>
                    <span className="font-semibold">7</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Get new content alerts and a free Puerto Rico History Cheatsheet.
                </p>
                <NewsletterForm variant="compact" />
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Heart className="h-4 w-4 text-red-500" /> Support This Project
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  This website is free to use. Support our work by sharing with others 
                  or purchasing books through our affiliate links.
                </p>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link to="/reading-list">Browse Reading List</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
