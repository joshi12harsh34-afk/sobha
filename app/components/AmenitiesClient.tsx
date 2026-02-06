'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Dumbbell, PartyPopper, Baby, Trophy } from 'lucide-react';
import { AMENITIES, SEO_KEYWORDS } from '@/data/projectData';
import { useEnquiryForm } from '@/components/ui-custom/EnquiryFormContext';
import { useClickTracking } from '@/hooks/use-tracking';

export function AmenitiesClient() {
    const { openForm } = useEnquiryForm();
    const { trackClick, trackCall } = useClickTracking();

    const handleScheduleVisit = () => {
        trackClick('schedule_visit_button_click', { location: 'amenities_page' });
        openForm('schedule');
    };
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = document.querySelectorAll('.scroll-animate');
        elements.forEach((el) => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const categories = ['All', ...Array.from(new Set(AMENITIES.map((a) => a.category)))];

    const filteredAmenities =
        activeCategory === 'All'
            ? AMENITIES
            : AMENITIES.filter((a) => a.category === activeCategory);

    const amenityStats = [
        { value: '25+', label: 'World-Class Amenities' },
        { value: '4', label: 'Swimming Pools' },
        { value: '7', label: 'Tower-Specific Facilities' },
        { value: '7.5-Acre', label: 'Landscaped Gardens' },
    ];

    return (
        <>






            {/* Tower Amenities Section */}
            <section className="section-padding bg-warm-white-50">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="scroll-animate">
                            <span className="text-primary font-medium uppercase tracking-wider text-sm">
                                Tower Facilities
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2 mb-4">
                                Extra Amenities in Each Tower
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Every tower at Eldeco 7 Peaks Residences features exclusive
                                amenities at the ground floor level, ensuring convenience and
                                luxury right at your doorstep.
                            </p>

                            <div className="space-y-4">
                                {[
                                    'Indoor games room with table tennis, carrom, and chess',
                                    'Multi-purpose hall for community gatherings',
                                    'Reading room and library',
                                    'Yoga and meditation center',
                                    'Senior citizen sitting area',
                                    'Convenience store for daily essentials',
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-border hover:shadow-sm transition-all">
                                        <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <span className="text-xs font-bold">{index + 1}</span>
                                        </div>
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="scroll-animate relative aspect-video">
                            <Image
                                src="/images/lobby.jpg"
                                alt="Eldeco 7 Peaks Tower Amenities"
                                fill
                                className="rounded-2xl shadow-card border border-border object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </div>
                </div>
            </section>


        </>
    );
}
