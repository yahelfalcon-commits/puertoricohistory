// ============================================================================
// CITATION POLICY PAGE
// ============================================================================

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CheckCircle, ExternalLink } from 'lucide-react';

export function CitationPolicyPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Citation Policy</h1>
          <p className="text-muted-foreground">
            Our commitment to accuracy, attribution, and scholarly standards
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <BookOpen className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-bold mb-2">Our Citation Philosophy</h2>
                <p className="text-muted-foreground">
                  Every factual claim on this website is supported by citations to authoritative 
                  sources. We believe transparency about sources is essential for educational 
                  integrity and enables users to verify information and explore further.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 prose dark:prose-invert max-w-none">
            <h2>Source Categories</h2>
            
            <h3>Primary Sources</h3>
            <p>
              We prioritize primary sources, including:
            </p>
            <ul>
              <li>U.S. government documents (laws, treaties, court decisions)</li>
              <li>Puerto Rico government documents (laws, official records)</li>
              <li>Historical speeches and writings</li>
              <li>Official reports and statistics</li>
              <li>Contemporary newspaper accounts</li>
            </ul>

            <h3>Secondary Sources</h3>
            <p>
              We use scholarly secondary sources, including:
            </p>
            <ul>
              <li>Peer-reviewed academic articles</li>
              <li>Books from university presses</li>
              <li>Reputable encyclopedias (Britannica, academic reference works)</li>
              <li>Reports from established research institutions</li>
            </ul>

            <h3>Sources We Avoid</h3>
            <p>
              We generally do not cite:
            </p>
            <ul>
              <li>Personal blogs or unverified social media posts</li>
              <li>Partisan sources without scholarly backing</li>
              <li>Content farms or low-quality aggregators</li>
              <li>Sources with known factual errors or biases</li>
            </ul>

            <h2>Citation Format</h2>
            <p>
              Each citation includes:
            </p>
            <ul>
              <li><strong>Author/Organization:</strong> Who created the source</li>
              <li><strong>Title:</strong> The specific document or article</li>
              <li><strong>Year:</strong> When it was published</li>
              <li><strong>URL:</strong> A stable link to the source</li>
              <li><strong>Publisher:</strong> The publishing organization (when relevant)</li>
            </ul>

            <h2>How to Cite This Website</h2>
            <p>
              If you use content from this website in your own work, please cite it appropriately:
            </p>

            <div className="bg-muted p-4 rounded-lg my-4">
              <p className="text-sm font-medium mb-2">APA Format:</p>
              <p className="text-sm font-mono">
                Puerto Rico History: 1898–Today. ({new Date().getFullYear()}). [Page Title]. 
                Retrieved from [URL]
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg my-4">
              <p className="text-sm font-medium mb-2">Chicago Format:</p>
              <p className="text-sm font-mono">
                "[Page Title]." Puerto Rico History: 1898–Today. Accessed {new Date().toLocaleDateString()}. [URL].
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg my-4">
              <p className="text-sm font-medium mb-2">MLA Format:</p>
              <p className="text-sm font-mono">
                "[Page Title]." Puerto Rico History: 1898–Today, {new Date().getFullYear()}, [URL].
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              Each page on our site includes a "Cite this section" feature that provides 
              properly formatted citations for that specific content.
            </p>

            <h2>Verifying Our Sources</h2>
            <p>
              We encourage users to verify information by:
            </p>
            <ul>
              <li>Clicking citation links to view original sources</li>
              <li>Consulting multiple sources on important topics</li>
              <li>Checking publication dates for the most current information</li>
              <li>Contacting us if you find errors or have questions</li>
            </ul>

            <h2>Reporting Errors</h2>
            <p>
              If you believe we have cited a source incorrectly or made a factual error:
            </p>
            <ol>
              <li>Check the original source to confirm the error</li>
              <li>Gather the correct information with supporting sources</li>
              <li>Email us at contact@puertoricohistory.org with details</li>
              <li>We will review and correct verified errors promptly</li>
            </ol>

            <h2>Updates and Corrections</h2>
            <p>
              We regularly:
            </p>
            <ul>
              <li>Review and update citations as sources change</li>
              <li>Replace broken links when possible</li>
              <li>Add new sources as they become available</li>
              <li>Correct errors brought to our attention</li>
            </ul>

            <h2>Primary Source Excerpts</h2>
            <p>
              When we quote from primary sources:
            </p>
            <ul>
              <li>Excerpts are limited to what is necessary for educational purposes</li>
              <li>Full documents are linked when available online</li>
              <li>Archival sources are cited with collection information</li>
              <li>We respect copyright and fair use guidelines</li>
            </ul>

            <h2>Contact</h2>
            <p>
              Questions about our citation policy? Contact us at:{' '}
              <a href="mailto:contact@puertoricohistory.org" className="text-primary hover:underline">
                contact@puertoricohistory.org
              </a>
            </p>
          </CardContent>
        </Card>

        {/* Quality Badges */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-card rounded-lg text-center">
            <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium">Fact-Checked</p>
          </div>
          <div className="p-4 bg-card rounded-lg text-center">
            <ExternalLink className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <p className="text-sm font-medium">Sourced</p>
          </div>
          <div className="p-4 bg-card rounded-lg text-center">
            <BookOpen className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <p className="text-sm font-medium">Educational</p>
          </div>
          <div className="p-4 bg-card rounded-lg text-center">
            <Badge className="h-8 w-8 mx-auto mb-2 flex items-center justify-center">CC</Badge>
            <p className="text-sm font-medium">Citable</p>
          </div>
        </div>
      </div>
    </div>
  );
}
