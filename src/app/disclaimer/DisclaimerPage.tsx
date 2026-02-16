// ============================================================================
// DISCLAIMER PAGE
// ============================================================================

import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Disclaimer</h1>
          <p className="text-muted-foreground">Important information about the content on this website</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="border-yellow-500/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-8 w-8 text-yellow-500 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-bold mb-2">Educational Purpose Only</h2>
                <p className="text-muted-foreground">
                  The information provided on Puerto Rico History: 1898–Today is for educational 
                  purposes only. While we strive for accuracy, users should verify critical 
                  information from primary sources.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardContent className="p-6 prose dark:prose-invert max-w-none">
            <h2>Historical Interpretation</h2>
            <p>
              History involves interpretation and ongoing scholarly debate. Different historians 
              may interpret the same events differently based on their sources, methodologies, 
              and perspectives. This website presents widely accepted historical accounts while 
              acknowledging areas of scholarly debate.
            </p>

            <h2>Citation of Sources</h2>
            <p>
              We cite authoritative sources for all factual claims. However:
            </p>
            <ul>
              <li>
                Sources may themselves contain errors or reflect the limitations of their time
              </li>
              <li>
                New research may provide additional context or challenge previous interpretations
              </li>
              <li>
                Primary sources should be consulted for the most authoritative information
              </li>
              <li>
                Links to external sources may change or become unavailable over time
              </li>
            </ul>

            <h2>Political Neutrality</h2>
            <p>
              Puerto Rico's political status is a matter of ongoing debate. This website aims to:
            </p>
            <ul>
              <li>Present factual information about all status options</li>
              <li>Report plebiscite results accurately</li>
              <li>Include diverse perspectives from different political viewpoints</li>
              <li>Avoid advocating for any particular status option</li>
            </ul>
            <p>
              Our goal is to inform, not to persuade. Users are encouraged to form their own 
              conclusions based on the evidence presented.
            </p>

            <h2>Affiliate Relationships</h2>
            <p>
              Some links on this website are affiliate links, primarily for books and educational 
              materials. This means:
            </p>
            <ul>
              <li>We may earn a commission if you purchase through these links</li>
              <li>This comes at no additional cost to you</li>
              <li>We only recommend materials we believe are educationally valuable</li>
              <li>Affiliate relationships do not influence our editorial content</li>
            </ul>

            <h2>External Links</h2>
            <p>
              This website contains links to external sites for reference and further reading. We:
            </p>
            <ul>
              <li>Do not control the content of external sites</li>
              <li>Are not responsible for changes to external content</li>
              <li>Do not endorse all views expressed on linked sites</li>
              <li>Encourage critical evaluation of all sources</li>
            </ul>

            <h2>Copyright and Fair Use</h2>
            <p>
              Primary source excerpts are used under the doctrine of fair use for educational 
              purposes. We:
            </p>
            <ul>
              <li>Limit excerpts to what is necessary for educational purposes</li>
              <li>Provide citations and links to full documents where available</li>
              <li>Respect copyright and intellectual property rights</li>
              <li>Will remove any content that violates copyright upon notification</li>
            </ul>

            <h2>No Legal or Professional Advice</h2>
            <p>
              The content on this website does not constitute:
            </p>
            <ul>
              <li>Legal advice</li>
              <li>Professional historical consultation</li>
              <li>Official government information</li>
              <li>Investment or financial advice</li>
            </ul>

            <h2>Contact Us</h2>
            <p>
              If you have concerns about the accuracy of any content, or if you believe content 
              violates copyright or other rights, please contact us at:{' '}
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
