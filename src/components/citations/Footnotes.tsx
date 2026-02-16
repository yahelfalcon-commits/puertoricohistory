// ============================================================================
// FOOTNOTES - Section footnotes for citations
// ============================================================================

import { getCitation, formatAPA } from '@/data/citations';


interface FootnotesProps {
  citationIds: string[];
}

export function Footnotes({ citationIds }: FootnotesProps) {
  const uniqueIds = Array.from(new Set(citationIds));
  const citations = uniqueIds.map(id => getCitation(id)).filter(Boolean);

  if (citations.length === 0) return null;

  return (
    <section className="mt-8 pt-8 border-t">
      <h3 className="text-lg font-semibold mb-4">References</h3>
      <ol className="space-y-3">
        {citations.map((citation, index) => (
          <li key={citation!.id} id={`footnote-${citation!.id}`} className="text-sm">
            <span className="text-muted-foreground mr-2">[{index + 1}]</span>
            <span dangerouslySetInnerHTML={{ 
              __html: formatAPA(citation!).replace(
                citation!.url, 
                `<a href="${citation!.url}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline inline-flex items-center gap-1">${citation!.url}<svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>`
              ) 
            }} />
          </li>
        ))}
      </ol>
    </section>
  );
}

// Cite This Section component
interface CiteThisSectionProps {
  title: string;
  url: string;
  accessedDate?: string;
}

export function CiteThisSection({ title, url, accessedDate = new Date().toISOString().split('T')[0] }: CiteThisSectionProps) {
  const siteName = 'Puerto Rico History: 1898–Today';
  
  const apaCitation = `${siteName}. (${new Date().getFullYear()}). ${title}. Retrieved ${accessedDate}, from ${url}`;
  const chicagoCitation = `"${title}." ${siteName}. Accessed ${accessedDate}. ${url}.`;
  const mlaCitation = `"${title}." ${siteName}, ${new Date().getFullYear()}, ${url}.`;

  return (
    <div className="mt-8 p-4 bg-muted/50 rounded-lg">
      <h4 className="font-medium mb-3">Cite this section</h4>
      <div className="space-y-3 text-sm">
        <div>
          <p className="text-xs text-muted-foreground mb-1">APA</p>
          <p className="font-mono text-xs bg-background p-2 rounded">{apaCitation}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Chicago</p>
          <p className="font-mono text-xs bg-background p-2 rounded">{chicagoCitation}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">MLA</p>
          <p className="font-mono text-xs bg-background p-2 rounded">{mlaCitation}</p>
        </div>
      </div>
    </div>
  );
}
