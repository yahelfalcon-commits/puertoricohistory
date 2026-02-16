// ============================================================================
// NEWSLETTER FORM - Email subscription component
// ============================================================================

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Mail, Check, Loader2 } from 'lucide-react';

interface NewsletterFormProps {
  variant?: 'default' | 'compact' | 'inline';
  onSuccess?: () => void;
}

export function NewsletterForm({ variant = 'default', onSuccess }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, this would call your email service API
    // e.g., Mailchimp, ConvertKit, SendGrid, etc.
    
    setIsLoading(false);
    setIsSuccess(true);
    toast.success('Successfully subscribed! Check your email for the free cheatsheet.');
    
    if (onSuccess) {
      onSuccess();
    }

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setEmail('');
    }, 3000);
  };

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
          disabled={isLoading || isSuccess}
        />
        <Button 
          type="submit" 
          size="sm"
          disabled={isLoading || isSuccess}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isSuccess ? (
            <Check className="h-4 w-4" />
          ) : (
            'Subscribe'
          )}
        </Button>
      </form>
    );
  }

  if (variant === 'inline') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2 items-center">
        <Mail className="h-4 w-4 text-muted-foreground" />
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-[200px]"
          disabled={isLoading || isSuccess}
        />
        <Button 
          type="submit" 
          size="sm"
          disabled={isLoading || isSuccess}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isSuccess ? (
            <Check className="h-4 w-4" />
          ) : (
            'Subscribe'
          )}
        </Button>
      </form>
    );
  }

  // Default variant
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
            disabled={isLoading || isSuccess}
          />
        </div>
        <Button 
          type="submit"
          disabled={isLoading || isSuccess}
          className="min-w-[140px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Subscribing...
            </>
          ) : isSuccess ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Subscribed!
            </>
          ) : (
            'Get Free Cheatsheet'
          )}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
      </p>
    </form>
  );
}
