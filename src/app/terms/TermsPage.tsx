// ============================================================================
// TERMS OF SERVICE PAGE
// ============================================================================

import { Card, CardContent } from '@/components/ui/card';

export function TermsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card>
          <CardContent className="p-6 prose dark:prose-invert max-w-none">
            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using Puerto Rico History: 1898–Today (the "Website"), you agree 
              to be bound by these Terms of Service. If you do not agree to these terms, please 
              do not use the Website.
            </p>

            <h2>Use of Content</h2>
            <h3>Educational Use</h3>
            <p>
              The content on this Website is provided for educational purposes. You may:
            </p>
            <ul>
              <li>Read and view content for personal, non-commercial use</li>
              <li>Share links to our content on social media</li>
              <li>Cite our content in academic work with proper attribution</li>
              <li>Use content in classroom settings with attribution</li>
            </ul>

            <h3>Prohibited Uses</h3>
            <p>You may not:</p>
            <ul>
              <li>Reproduce, duplicate, or copy substantial portions of the Website without permission</li>
              <li>Use content for commercial purposes without written permission</li>
              <li>Modify or create derivative works from our content without permission</li>
              <li>Remove copyright notices or attribution from content</li>
              <li>Use automated systems to scrape or download content</li>
              <li>Interfere with the proper functioning of the Website</li>
            </ul>

            <h2>Intellectual Property</h2>
            <h3>Our Content</h3>
            <p>
              The original content on this Website, including text, graphics, logos, and 
              compilations of historical information, is owned by Puerto Rico History: 1898–Today 
              and is protected by copyright and other intellectual property laws.
            </p>

            <h3>Third-Party Content</h3>
            <p>
              Primary source excerpts are used under fair use for educational purposes. 
              Citations and links to original sources are provided. Third-party trademarks 
              and logos are property of their respective owners.
            </p>

            <h2>Accuracy of Information</h2>
            <p>
              We strive to provide accurate and up-to-date information. However:
            </p>
            <ul>
              <li>Historical interpretation involves ongoing scholarly debate</li>
              <li>New research may change our understanding of historical events</li>
              <li>We do not guarantee the completeness or accuracy of all information</li>
              <li>Users should verify critical information from primary sources</li>
            </ul>

            <h2>User Contributions</h2>
            <p>
              If you submit comments, suggestions, or corrections:
            </p>
            <ul>
              <li>You grant us permission to use your contributions</li>
              <li>You represent that your contributions are accurate and do not violate others' rights</li>
              <li>We reserve the right to edit or remove contributions</li>
            </ul>

            <h2>External Links</h2>
            <p>
              The Website contains links to external sites, including:
            </p>
            <ul>
              <li>Source documents and references</li>
              <li>Affiliate links to books and products</li>
              <li>Related educational resources</li>
            </ul>
            <p>
              We are not responsible for the content, accuracy, or practices of these external sites. 
              Affiliate relationships are disclosed in accordance with FTC guidelines.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
              THE WEBSITE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR 
              IMPLIED. WE DO NOT WARRANT THAT THE WEBSITE WILL BE UNINTERRUPTED, ERROR-FREE, OR 
              FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              IN NO EVENT SHALL PUERTO RICO HISTORY: 1898–TODAY BE LIABLE FOR ANY INDIRECT, 
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED 
              TO YOUR USE OF THE WEBSITE.
            </p>

            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Puerto Rico History: 1898–Today and its 
              affiliates from any claims, damages, or expenses arising from your use of the Website 
              or violation of these Terms.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We may modify these Terms at any time. Changes will be effective immediately upon 
              posting. Your continued use of the Website constitutes acceptance of the modified Terms.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms shall be governed by the laws of the United States. Any disputes shall 
              be resolved in the appropriate courts.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these Terms should be sent to:{' '}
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
