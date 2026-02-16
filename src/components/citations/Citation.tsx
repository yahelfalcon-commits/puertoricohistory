// ============================================================================
// CITATION - Inline citation component with footnote
// ============================================================================

import { useState } from 'react';
import { getCitation, formatAPA, formatChicago, formatMLA } from '@/data/citations';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Copy, ExternalLink, Check } from 'lucide-react';
import { toast } from 'sonner';

interface CitationProps {
  id: string;
  number?: number;
}

export function Citation({ id, number }: CitationProps) {
  const citation = getCitation(id);
  const [showDialog, setShowDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!citation) {
    console.warn(`Citation not found: ${id}`);
    return <span className="text-red-500">[Citation missing]</span>;
  }

  const handleCopy = (format: 'apa' | 'chicago' | 'mla') => {
    let text = '';
    switch (format) {
      case 'apa':
        text = formatAPA(citation);
        break;
      case 'chicago':
        text = formatChicago(citation);
        break;
      case 'mla':
        text = formatMLA(citation);
        break;
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(`${format.toUpperCase()} format copied!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const citationNumber = number || <sup className="text-primary">[*]</sup>;

  return (
    <>
      <HoverCard>
        <HoverCardTrigger asChild>
          <button 
            onClick={() => setShowDialog(true)}
            className="inline-flex items-center text-primary hover:underline cursor-pointer"
            aria-label={`Citation: ${citation.title}`}
          >
            {citationNumber}
          </button>
        </HoverCardTrigger>
        <HoverCardContent className="w-80">
          <div className="space-y-2">
            <p className="text-sm font-medium">{citation.title}</p>
            <p className="text-xs text-muted-foreground">
              {citation.author}, {citation.year}
            </p>
            <a 
              href={citation.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary flex items-center gap-1 hover:underline"
            >
              View source <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </HoverCardContent>
      </HoverCard>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Citation Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">{citation.title}</h4>
              <p className="text-sm text-muted-foreground">
                {citation.author}
              </p>
              <p className="text-sm text-muted-foreground">
                {citation.publisher && `${citation.publisher}, `}{citation.year}
              </p>
              <a 
                href={citation.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary flex items-center gap-1 hover:underline"
              >
                {citation.url} <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium">Copy citation:</p>
              
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="flex-1 p-3 bg-muted rounded text-sm">
                    {formatAPA(citation)}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleCopy('apa')}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">APA Format</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="flex-1 p-3 bg-muted rounded text-sm">
                    {formatChicago(citation)}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleCopy('chicago')}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Chicago Format</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="flex-1 p-3 bg-muted rounded text-sm">
                    {formatMLA(citation)}
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleCopy('mla')}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">MLA Format</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
