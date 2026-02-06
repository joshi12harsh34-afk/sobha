import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Suspense } from 'react';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/ui-custom/Header';
import { Footer } from '@/components/ui-custom/Footer';
import { FloatingButtons } from '@/components/ui-custom/FloatingButtons';
import { EnquiryFormProvider } from '@/components/ui-custom/EnquiryFormContext';
import { PageTracking } from '@/components/PageTracking';
import { GoogleTagManagerScript, GoogleTagManagerNoscript } from '@/components/GoogleTagManager';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-poppins'
});

export const metadata: Metadata = {
    title: 'SOBHAof Greater Noida | Luxury 2, 3 & 4 BR Apartments in Sector-01',
    description: 'SOBHAof Greater Noida offers luxury 2 BR, 3 BR & 4 BR apartments in Sector-01, Greater Noida. Launching February 2026. RERA approved premium residential project with world-class amenities. Book your dream home today!',
    keywords: 'SOBHAGreater Noida, SOBHA Sector 01, Luxury Apartments in Greater Noida, RERA Approved Projects, 2 BR Flats in Sector 01, 3 BR Flats in Greater Noida, 4 BR Flats in Greater Noida, SOBHA New Launch, Premium Residential Projects Greater Noida',
    authors: [{ name: 'SOBHAof Greater Noida' }],
    openGraph: {
        type: 'website',
        url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/`,
        title: 'SOBHAof Greater Noida | Luxury 2, 3 & 4 BR Apartments in Sector-01',
        description: 'SOBHAof Greater Noida offers luxury 2 BR, 3 BR & 4 BR apartments in Sector-01, Greater Noida. Launching February 2026. RERA approved premium residential project with world-class amenities.',
        images: [`${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/images/hero-banner.jpg`],
        siteName: 'SOBHAof Greater Noida',
        locale: 'en_IN',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'SOBHAof Greater Noida | Luxury 2, 3 & 4 BR Apartments in Sector-01',
        description: 'SOBHAof Greater Noida offers luxury 2 BR, 3 BR & 4 BR apartments in Sector-01, Greater Noida. Launching February 2026. RERA approved premium residential project with world-class amenities.',
        images: [`${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/images/hero-banner.jpg`],
    },
    verification: {
        // google: 'verification_token', // Add if available
    },
    other: {
        "geo.region": "IN-UP",
        "geo.placename": "Greater Noida",
        "geo.position": `${process.env.NEXT_PUBLIC_MAP_LATITUDE || '28.4744'};${process.env.NEXT_PUBLIC_MAP_LONGITUDE || '77.5030'}`,
        "ICBM": `${process.env.NEXT_PUBLIC_MAP_LATITUDE || '28.4744'}, ${process.env.NEXT_PUBLIC_MAP_LONGITUDE || '77.5030'}`,
    }
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
            <head>
                <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23C9A961'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/%3E%3C/svg%3E" />
                <meta
                    name="msvalidate.01"
                    content="3524B6D240DF1186AE4041FB52F1F623"
                />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "RealEstateListing",
                            "name": "SOBHAof Greater Noida",
                            "description": "Luxury 2 BR, 3 BR & 4 BR Apartments in Sector-01, Greater Noida. Launching February 2026. RERA approved premium residential project with world-class amenities.",
                            "url": process.env.NEXT_PUBLIC_BASE_URL || "https://eldecopeaks.com",
                            "image": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/images/hero-banner.jpg`,
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Sector-01",
                                "addressLocality": "Greater Noida",
                                "addressRegion": "Uttar Pradesh",
                                "postalCode": "201310",
                                "addressCountry": "IN"
                            },
                            "price": "₹17,000* per sq ft",
                            "priceCurrency": "INR",
                            "numberOfRooms": {
                                "@type": "QuantitativeValue",
                                "minValue": 2,
                                "maxValue": 4,
                                "unitText": "BR"
                            },
                            "floorSize": {
                                "@type": "QuantitativeValue",
                                "minValue": 1300,
                                "maxValue": 2600,
                                "unitCode": "SQF"
                            },
                            "datePosted": "2024-01-01"
                        })
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Organization",
                            "name": "SOBHAof Greater Noida",
                            "url": process.env.NEXT_PUBLIC_BASE_URL || "https://eldecopeaks.com",
                            "logo": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/logo.png`,
                            "contactPoint": {
                                "@type": "ContactPoint",
                                "telephone": process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 88009 82328",
                                "contactType": "sales",
                                "areaServed": "IN",
                                "availableLanguage": ["English", "Hindi"]
                            },
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Sector-01",
                                "addressLocality": "Greater Noida",
                                "addressRegion": "Uttar Pradesh",
                                "postalCode": "201310",
                                "addressCountry": "IN"
                            }
                        })
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "BreadcrumbList",
                            "itemListElement": [
                                {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": process.env.NEXT_PUBLIC_BASE_URL || "https://eldecopeaks.com"
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "About",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/about`
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Price List",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/price-list`
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 4,
                                    "name": "Amenities",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/amenities`
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 5,
                                    "name": "Location",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/location`
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 6,
                                    "name": "Gallery",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/gallery`
                                },
                                {
                                    "@type": "ListItem",
                                    "position": 7,
                                    "name": "Contact",
                                    "item": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/contact`
                                }
                            ]
                        })
                    }}
                />
                {/* Google Analytics - deferred to improve initial load */}
                <Script
                    id="ga-script-src"
                    strategy="lazyOnload"
                    src="https://www.googletagmanager.com/gtag/js?id=G-JHT8YGP76L"
                />
                <Script
                    id="ga-script-inline"
                    strategy="lazyOnload"
                    dangerouslySetInnerHTML={{
                        __html: `
                          window.dataLayer = window.dataLayer || [];
                          function gtag(){dataLayer.push(arguments);}
                          gtag('js', new Date());
                          gtag('config', 'G-JHT8YGP76L', { page_path: window.location.pathname });
                        `,
                    }}
                />
                <GoogleTagManagerScript />
            </head>
            <body className={inter.className}>
                <GoogleTagManagerNoscript />
                <EnquiryFormProvider>
                    <Suspense fallback={null}>
                        <PageTracking />
                    </Suspense>
                    <div className="min-h-screen flex flex-col">
                        <Header />
                        <main className="flex-grow">
                            {children}
                        </main>
                        <Footer />
                        <FloatingButtons />
                    </div>
                </EnquiryFormProvider>
            </body>
        </html>
    );
}
