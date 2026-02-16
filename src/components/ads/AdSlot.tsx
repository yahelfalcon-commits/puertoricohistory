// ============================================================================
// AD SLOT - Advertisement integration component
// ============================================================================

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface AdSlotProps {
  position: 'header' | 'sidebar' | 'inline' | 'footer';
  size: 'banner' | 'rectangle' | 'skyscraper';
  label?: string;
  className?: string;
  // Google AdSense specific props
  adClient?: string;      // ca-pub-XXXXXXXXXXXXXXXX
  adSlot?: string;        // Your ad slot ID
  adFormat?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
}

const sizeClasses = {
  banner: 'h-[90px] w-full max-w-[728px]',
  rectangle: 'h-[250px] w-[300px]',
  skyscraper: 'h-[600px] w-[160px]',
};

// ============================================
// GOOGLE ADSENSE INTEGRATION
// ============================================
// 
// 1. Sign up at https://www.google.com/adsense
// 2. Add your site and get approved
// 3. Create ad units in your AdSense dashboard
// 4. Replace the placeholder values below with your actual IDs
//
// To enable ads, set these environment variables or pass as props:
// - VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
// - VITE_ADSENSE_HEADER_SLOT=XXXXXXXXXX
// - VITE_ADSENSE_SIDEBAR_SLOT=XXXXXXXXXX
// - VITE_ADSENSE_FOOTER_SLOT=XXXXXXXXXX

export function AdSlot({ 
  position, 
  size, 
  label = 'Advertisement', 
  className,
  adClient = import.meta.env.VITE_ADSENSE_CLIENT || '',
  adSlot = '',
  adFormat = 'auto'
}: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);

  // Load Google AdSense ad
  useEffect(() => {
    // Only run if we have a valid ad client and slot
    if (!adClient || !adSlot) return;

    // Check if AdSense script is already loaded
    const existingScript = document.querySelector('script[src*="adsbygoogle"]');
    
    if (!existingScript) {
      // Load AdSense script
      const script = document.createElement('script');
      script.src = `https://pagead2.googlesyndisplay.com/pagead/js/adsbygoogle.js?client=${adClient}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }

    // Push the ad
    try {
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, [adClient, adSlot]);

  // If no ad credentials configured, show placeholder
  if (!adClient || !adSlot) {
    return (
      <div 
        className={cn(
          'flex flex-col items-center justify-center',
          'bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg',
          'mx-auto',
          sizeClasses[size],
          className
        )}
        aria-label={`${label} - Ad Slot`}
      >
        <span className="text-xs text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
        <span className="text-xs text-muted-foreground/60 mt-1">
          {position} - {size}
        </span>
        
        {/* Placeholder ad content */}
        <div className="mt-2 px-4 py-1 bg-primary/10 rounded text-xs text-primary">
          Ad Space Available
        </div>
        
        {/* Debug info - remove in production */}
        <span className="text-[10px] text-muted-foreground/40 mt-1">
          Set VITE_ADSENSE_CLIENT env var to enable
        </span>
      </div>
    );
  }

  // Render Google AdSense ad
  return (
    <div className={cn('mx-auto', sizeClasses[size], className)}>
      <span className="text-xs text-muted-foreground uppercase tracking-wider block text-center mb-1">
        {label}
      </span>
      <div ref={adRef}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}

// ============================================
// ALTERNATIVE AD NETWORKS
// ============================================
// 
// If you don't want to use Google AdSense, here are alternatives:
//
// 1. **Carbon Ads** (Design/tech focused)
//    https://www.carbonads.net/
//    Good for educational/tech sites
//
// 2. **EthicalAds** (Privacy-focused)
//    https://www.ethicalads.io/
//    No tracking, developer-focused
//
// 3. **BuySellAds** (Marketplace)
//    https://www.buysellads.com/
//    Direct ad sales
//
// 4. **Amazon Native Shopping Ads**
//    https://affiliate-program.amazon.com/
//    Product recommendations
//
// 5. **Mediavine** (High-traffic sites)
//    https://www.mediavine.com/
//    Requires 50k+ sessions/month
//
// 6. **AdThrive** (High-traffic sites)
//    https://www.adthrive.com/
//    Requires 100k+ pageviews/month

// ============================================
// CUSTOM AD COMPONENT (for direct sales)
// ============================================

interface CustomAdProps {
  imageUrl: string;
  linkUrl: string;
  altText: string;
  className?: string;
}

export function CustomAd({ imageUrl, linkUrl, altText, className }: CustomAdProps) {
  return (
    <a 
      href={linkUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={cn('block', className)}
    >
      <img 
        src={imageUrl} 
        alt={altText}
        className="w-full h-auto rounded-lg"
      />
    </a>
  );
}

// ============================================
// AFFILIATE PRODUCT CARD
// ============================================

interface AffiliateCardProps {
  title: string;
  author?: string;
  description: string;
  price?: string;
  imageUrl?: string;
  affiliateUrl: string;
  category: 'book' | 'course' | 'documentary' | 'merchandise';
}

export function AffiliateCard({ 
  title, 
  author,
  description, 
  price, 
  imageUrl, 
  affiliateUrl, 
  category 
}: AffiliateCardProps) {
  const categoryLabels = {
    book: 'Recommended Book',
    course: 'Online Course',
    documentary: 'Documentary',
    merchandise: 'Merchandise',
  };

  return (
    <a 
      href={affiliateUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="block group"
    >
      <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-card">
        {imageUrl && (
          <div className="aspect-video bg-muted relative overflow-hidden">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
        )}
        <div className="p-4">
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            {categoryLabels[category]}
          </span>
          <h4 className="font-semibold mt-1 group-hover:text-primary transition-colors">
            {title}
          </h4>
          {author && (
            <p className="text-sm text-muted-foreground">by {author}</p>
          )}
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {description}
          </p>
          {price && (
            <p className="text-sm font-medium mt-2">{price}</p>
          )}
          <span className="text-xs text-muted-foreground mt-2 inline-flex items-center">
            Learn more 
            <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </span>
        </div>
      </div>
    </a>
  );
}

// Add TypeScript declaration for adsbygoogle
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
