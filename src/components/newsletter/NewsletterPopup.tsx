// ============================================================================
// NEWSLETTER POPUP - Modal popup for email subscription
// ============================================================================

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { NewsletterForm } from './NewsletterForm';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NewsletterPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewsletterPopup({ isOpen, onClose }: NewsletterPopupProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-2xl">
            Get Your Free Puerto Rico History Cheatsheet
          </DialogTitle>
          <DialogDescription className="text-center">
            Join 10,000+ subscribers and receive:
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
              <span>Key dates and events from 1898 to present</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
              <span>Important figures and their contributions</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
              <span>Political status timeline and plebiscite results</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
              <span>Monthly updates on new content and features</span>
            </li>
          </ul>

          <NewsletterForm onSuccess={onClose} />
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="w-full"
          >
            No thanks, I&apos;ll explore without the cheatsheet
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
