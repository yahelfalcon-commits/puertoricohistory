// ============================================================================
// FOOTER - Site footer with navigation and newsletter
// ============================================================================

import { Link } from 'react-router-dom';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { footerNavigation, siteConfig } from '@/data';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-500 via-white to-blue-500 border border-gray-200" />
              <span className="font-bold text-lg">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              An interactive educational resource exploring Puerto Rico's political 
              and social history from 1898 to the present day.
            </p>
            <div className="flex gap-2">
              <a 
                href={`https://twitter.com/${siteConfig.social.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href={`https://facebook.com/${siteConfig.social.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href={`https://instagram.com/${siteConfig.social.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="mailto:contact@puertoricohistory.org"
                className="p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerNavigation.explore.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerNavigation.resources.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest updates and a free Puerto Rico History Cheatsheet.
            </p>
            <NewsletterForm variant="compact" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {siteConfig.author}. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {footerNavigation.legal.map((item) => (
                <Link 
                  key={item.name}
                  to={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground mt-4 text-center">
            This website is for educational purposes only. All historical content is 
            sourced from reputable sources and cited appropriately. 
            <Link to="/disclaimer" className="underline ml-1">Read full disclaimer</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
