import { Metadata } from 'next';
import { SinglePageClient } from '@/components/SinglePageClient';
import { SEO_KEYWORDS } from '@/data/projectData';

export const metadata: Metadata = {
    title: 'SOBHAof Greater Noida | Luxury 2, 3 & 4 BR Apartments in Sector-01',
    description: 'SOBHAof Greater Noida offers luxury 2 BR, 3 BR & 4 BR apartments in Sector-01, Greater Noida. Launching February 2026. RERA approved premium residential project with world-class amenities. Book your dream home today!',
    keywords: [
        ...SEO_KEYWORDS.primary,
        ...SEO_KEYWORDS.secondary
    ],
    alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://eldecopeaks.com'}/`,
    },
};

export default function HomePage() {
    return (
        <main>
            <SinglePageClient />
        </main>
    );
}
