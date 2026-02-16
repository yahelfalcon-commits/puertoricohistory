// ============================================================================
// MAIN APP - Puerto Rico History Educational Website
// ============================================================================

import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { AdSlot } from '@/components/ads/AdSlot';
import { NewsletterPopup } from '@/components/newsletter/NewsletterPopup';
import { ScrollToTop } from '@/components/ScrollToTop';

// Pages
import { HomePage } from '@/app/HomePage';
import { TimelinePage } from '@/app/timeline/TimelinePage';
import { ErasPage } from '@/app/eras/ErasPage';
import { EraDetailPage } from '@/app/eras/EraDetailPage';
import { MapPage } from '@/app/map/MapPage';
import { QuizPage } from '@/app/quiz/QuizPage';
import { QuizDetailPage } from '@/app/quiz/QuizDetailPage';
import { SourcesPage } from '@/app/sources/SourcesPage';
import { GlossaryPage } from '@/app/glossary/GlossaryPage';
import { ReadingListPage } from '@/app/reading-list/ReadingListPage';
import { AboutPage } from '@/app/AboutPage';
import { ComparePage } from '@/app/ComparePage';

// Legal pages
import { PrivacyPage } from '@/app/privacy/PrivacyPage';
import { TermsPage } from '@/app/terms/TermsPage';
import { DisclaimerPage } from '@/app/disclaimer/DisclaimerPage';
import { CitationPolicyPage } from '@/app/citation-policy/CitationPolicyPage';

// Search page
import { SearchPage } from '@/app/SearchPage';

// Event detail page
import { EventDetailPage } from '@/app/EventDetailPage';

function App() {
  const [showNewsletter, setShowNewsletter] = useState(false);
  const location = useLocation();

  // Show newsletter popup after 30 seconds on first visit
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('newsletter-popup-seen');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowNewsletter(true);
        sessionStorage.setItem('newsletter-popup-seen', 'true');
      }, 30000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Track page views for analytics (placeholder)
  useEffect(() => {
    // Analytics tracking would go here
    console.log('Page view:', location.pathname);
  }, [location]);

  return (
    <ThemeProvider defaultTheme="light" storageKey="pr-history-theme">
      <div className="min-h-screen bg-background font-sans antialiased">
        <Navigation />
        
        {/* Header Ad Slot */}
        <div className="w-full bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-2">
            <AdSlot position="header" size="banner" label="Advertisement" />
          </div>
        </div>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/eras" element={<ErasPage />} />
            <Route path="/eras/:eraId" element={<EraDetailPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/quiz/:quizId" element={<QuizDetailPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/event/:eventId" element={<EventDetailPage />} />
            
            {/* Legal pages */}
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/citation-policy" element={<CitationPolicyPage />} />
          </Routes>
        </main>

        <Footer />
        
        {/* Newsletter Popup */}
        <NewsletterPopup 
          isOpen={showNewsletter} 
          onClose={() => setShowNewsletter(false)} 
        />
        
        {/* Scroll to Top Button */}
        <ScrollToTop />
        
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
