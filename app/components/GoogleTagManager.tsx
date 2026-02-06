'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

// We reuse the GA env key for GTM as requested
const GTM_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID;

/**
 * Google Tag Manager Script Component (for <head>)
 * Mirrors the GTM snippet pattern from the provided example
 */
export function GoogleTagManagerScript() {
  // Track page view on route change (push to dataLayer)
  const pathname = usePathname();

  useEffect(() => {
    if (!GTM_ID || typeof window === 'undefined' || !window.dataLayer) return;

    window.dataLayer.push({
      event: 'page_view',
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  if (!GTM_ID) {
    return null;
  }

  return (
    <Script
      id="gtm-script"
      // Load GTM afterInteractive to avoid blocking initial render
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
if (window.location.hash === "#_=_") { history.replaceState(null, "", window.location.pathname + window.location.search); }`,
      }}
    />
  );
}

/**
 * Google Tag Manager Noscript Component (for <body>)
 * Fallback for users with JavaScript disabled
 */
export function GoogleTagManagerNoscript() {
  if (!GTM_ID) {
    return null;
  }

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
}
