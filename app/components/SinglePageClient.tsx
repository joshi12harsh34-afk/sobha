'use client';

import { HomeClient } from '@/components/HomeClient';
import { AboutClient } from '@/components/AboutClient';
import { PriceListClient } from '@/components/PriceListClient';
import { AmenitiesClient } from '@/components/AmenitiesClient';
import { GalleryClient } from '@/components/GalleryClient';
import { LocationClient } from '@/components/LocationClient';
import { ContactClient } from '@/components/ContactClient';

export function SinglePageClient() {
    return (
        <>
            <HomeClient />
            <AboutClient />
            <PriceListClient />
            <AmenitiesClient />
            <GalleryClient />
            <LocationClient />
            <ContactClient />
        </>
    );
}

