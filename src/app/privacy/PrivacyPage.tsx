// ============================================================================
// PRIVACY POLICY PAGE
// ============================================================================

import { Card, CardContent } from '@/components/ui/card';

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card>
          <CardContent className="p-6 prose dark:prose-invert max-w-none">
            <h2>Introduction</h2>
            <p>
              Puerto Rico History: 1898–Today ("we," "our," or "us") is committed to protecting 
              your privacy. This Privacy Policy explains how we collect, use, and safeguard your 
              information when you visit our website.
            </p>

            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <ul>
              <li>
                <strong>Email Address:</strong> When you subscribe to our newsletter, we collect 
                your email address to send you updates and the free cheatsheet you requested.
              </li>
              <li>
                <strong>Preferences:</strong> You may optionally provide preferences for content 
                topics you're interested in.
              </li>
            </ul>

            <h3>Information Automatically Collected</h3>
            <ul>
              <li>
                <strong>Usage Data:</strong> We collect information about how you interact with 
                our website, including pages visited, time spent, and features used.
              </li>
              <li>
                <strong>Device Information:</strong> We collect information about your device, 
                including browser type, operating system, and IP address.
              </li>
              <li>
                <strong>Cookies:</strong> We use cookies to enhance your experience, remember 
                your preferences (including theme settings), and analyze website traffic.
              </li>
            </ul>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>To provide and maintain our educational content</li>
              <li>To send newsletters and updates (if subscribed)</li>
              <li>To analyze and improve our website</li>
              <li>To detect and prevent technical issues</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2>Newsletter</h2>
            <p>
              Our newsletter is managed through [Email Service Provider]. When you subscribe:
            </p>
            <ul>
              <li>Your email address is stored securely</li>
              <li>You can unsubscribe at any time using the link in any email</li>
              <li>We send approximately 1-2 emails per month</li>
              <li>We do not sell or share your email with third parties for marketing</li>
            </ul>

            <h2>Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul>
              <li>
                <strong>Analytics:</strong> We may use Google Analytics or similar services to 
                understand website usage. These services use cookies and collect usage data.
              </li>
              <li>
                <strong>Advertising:</strong> We may display ads through Google AdSense or similar 
                networks. These services may use cookies to personalize ads.
              </li>
              <li>
                <strong>Affiliate Links:</strong> Some links to books and products are affiliate 
                links. When you click these links, the retailer may place cookies.
              </li>
            </ul>

            <h2>Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information. 
              However, no method of transmission over the Internet is 100% secure, and we cannot 
              guarantee absolute security.
            </p>

            <h2>Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Unsubscribe from our newsletter at any time</li>
            </ul>

            <h2>Children's Privacy</h2>
            <p>
              Our website is intended for users 13 years of age and older. We do not knowingly 
              collect personal information from children under 13.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any 
              changes by posting the new policy on this page and updating the "Last updated" date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:{' '}
              <a href="mailto:contact@puertoricohistory.org" className="text-primary hover:underline">
                contact@puertoricohistory.org
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
