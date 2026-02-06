'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Navigation, School, Activity, ShoppingBag, Train, Plane, Building2, Check } from 'lucide-react';
import { LOCATION_ADVANTAGES, PROJECT_INFO, SEO_KEYWORDS } from '@/data/projectData';
import { useEnquiryForm } from '@/components/ui-custom/EnquiryFormContext';
import { useClickTracking } from '@/hooks/use-tracking';

export function LocationClient() {
    const { openForm } = useEnquiryForm();
    const { trackClick, trackCall } = useClickTracking();

    const handleScheduleVisit = () => {
        trackClick('schedule_visit_button_click', { location: 'location_page' });
        openForm('schedule');
    };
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

    const nearbyPlaces = [
        {

            title: 'Educational Institutions',
            places: [
                { name: 'Galgotias University', distance: '9.4 km' },
                { name: 'Shiv Nadar University', distance: '12.8 km' },
                { name: 'Amity University', distance: '33.9 km' },
                { name: 'Delhi Public School', distance: '9.9 km' },
            ],
        },
        {

            title: 'Healthcare & Hotels',
            places: [
                { name: 'Fortis Hospital', distance: '4.0 km' },
                { name: 'Radisson Blu Hotel', distance: '4.5 km' },

            ],
        },
        {

            title: 'Industrial Hubs & Expressways',
            places: [
                { name: 'Kasna Industrial Area', distance: '7.0 km' },
                { name: 'Jaypee Cricket Stadium', distance: '18.3 km' },
                { name: 'Buddh International Circut', distance: '17.2 km' },
                { name: 'Yamuna Expressway', distance: '22.2 km' },
                { name: 'Noida-Greater Noida Expressway', distance: '21.1 km' },
                { name: 'DND Flyover', distance: '35.9 km' },
            ],
        },
        {

            title: 'Transportation',
            places: [
                { name: 'Pari Chowk Metro Station', distance: '7.7 km' },
                { name: 'Delta 1 Metro Station', distance: '6.0 km' },
                { name: 'Noida International Airport', distance: '40.0 km' },
                { name: 'Delhi Railway Station', distance: '48.1 km' },
            ],
        },
    ];

    const connectivity = [
        {
            icon: Navigation,
            title: 'Road Connectivity',
            description:
                'Close to the Noida-Greater Noida Expressway, Yamuna Expressway, GT Road, and Eastern Peripheral Expressway, enabling easy travel across Delhi NCR.',
        },
        {
            icon: Plane,
            title: 'Airport Access',
            description:
                'Noida International Airport enhances long-term accessibility and property appreciation.',
        },
        {
            icon: Building2,
            title: 'Employment Hubs',
            description:
                'Close to industrial areas, IT corridors, and commercial zones such as Ecotech, SEzs, and Kasna Industrial Area, making daily commute convenient.',
        },
    ];

    return (
        <>
            {/* Location Overview Section */}
            <section id="location" className="section-padding bg-warm-white pt-24">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left - Map/Image */}
                        <div className="scroll-animate">
                            <div className="relative rounded-2xl overflow-hidden shadow-card aspect-video">
                                <Image
                                    src="/images/location-map.jpg"
                                    alt="SOBHALocation Map Greater Noida"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute bottom-4 left-4 right-4 bg-warm-white/95 backdrop-blur-sm p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-primary mb-2">
                                        <MapPin className="w-5 h-5" />
                                        <span className="font-semibold">Project Location</span>
                                    </div>
                                    <p className="text-gray-700 text-sm">
                                        {PROJECT_INFO.location}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right - Content */}
                        <div className="scroll-animate">
                            <span className="text-primary font-medium uppercase tracking-wider text-sm">
                                Location
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2 mb-4">
                                Prime Location in Greater Noida
                            </h2>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    SOBHAof Greater Noida is strategically located in Sector-01,
                                    one of the most sought-after residential areas in
                                    Greater Noida. The location offers the perfect balance of
                                    connectivity, convenience, and tranquility.
                                </p>
                                <p>
                                    The project is just 3.5 km from Gaur Chowk and 1 km from FNG.
                                    With easy access to major expressways including NH-24 (10 km),
                                    residents can reach Delhi, Noida, and other NCR cities with ease.
                                </p>
                                <p>
                                    The Noida International Airport, located just 60 minutes away,
                                    will further enhance the connectivity and
                                    appreciation potential of this location.
                                </p>
                            </div>

                            {/* Quick Distance Info */}
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="bg-warm-white-50 p-4 rounded-xl border border-border hover:shadow-sm transition-all">
                                    <p className="text-2xl font-bold text-primary">3.5 km</p>
                                    <p className="text-sm text-gray-600">from Gaur Chowk</p>
                                </div>
                                <div className="bg-warm-white-50 p-4 rounded-xl border border-border hover:shadow-sm transition-all">
                                    <p className="text-2xl font-bold text-primary">1 km</p>
                                    <p className="text-sm text-gray-600">from FNG</p>
                                </div>
                                <div className="bg-warm-white-50 p-4 rounded-xl border border-border hover:shadow-sm transition-all">
                                    <p className="text-2xl font-bold text-primary">6 km</p>
                                    <p className="text-sm text-gray-600">from Metro (Sector 76)</p>
                                </div>
                                <div className="bg-warm-white-50 p-4 rounded-xl border border-border hover:shadow-sm transition-all">
                                    <p className="text-2xl font-bold text-primary">60 mins</p>
                                    <p className="text-sm text-gray-600">to Noida Airport</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Connectivity Section */}
            <section className="section-padding bg-warm-white-50">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Connectivity
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Excellent Connectivity
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Well-connected to major highways, business hubs, and essential
                            services
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {connectivity.map((item, index) => (
                            <div
                                key={index}
                                className="scroll-animate bg-warm-white rounded-xl p-6 shadow-card hover:shadow-hover border border-border transition-all"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Nearby Places Section */}
            <section className="section-padding bg-warm-white">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Nearby
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Everything Within Reach
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Schools, hospitals, shopping centers, and more - all within easy
                            reach
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {nearbyPlaces.map((category, index) => (
                            <div
                                key={index}
                                className="scroll-animate bg-warm-white-50 rounded-xl p-6 border border-border hover:shadow-sm transition-all"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="flex items-center gap-3 mb-4">

                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {category.title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {category.places.map((place, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center justify-between text-sm"
                                        >
                                            <span className="flex items-center gap-2 text-gray-700">
                                                <Check className="w-4 h-4 text-primary" />
                                                {place.name}
                                            </span>
                                            <span className="text-primary font-medium">
                                                {place.distance}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* Map Embed Section */}
            <section className="section-padding bg-warm-white">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Map
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Find Us on Map
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Visit our site office to experience the project firsthand
                        </p>
                    </div>

                    <div className="scroll-animate rounded-2xl overflow-hidden shadow-card border border-border">
                        <iframe
                            src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.9999999999995!2d${process.env.NEXT_PUBLIC_MAP_LONGITUDE || '77.5030'}!3d${process.env.NEXT_PUBLIC_MAP_LATITUDE || '28.4744'}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI4JzI3LjgiTiA3N8KwMzAnMTAuOCJF!5e0!3m2!1sen!2sin!4v1234567890`}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="SOBHAof Greater Noida Location"
                        />
                    </div>

                    <div className="mt-8 text-center scroll-animate">
                        <a
                            href={`https://www.google.com/maps/dir//${process.env.NEXT_PUBLIC_MAP_LATITUDE || '28.4744'},${process.env.NEXT_PUBLIC_MAP_LONGITUDE || '77.5030'}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackClick('get_directions_button_click', { location: 'location_map_section' })}
                            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                        >
                            <Navigation className="w-5 h-5" />
                            Get Directions
                        </a>
                    </div>
                </div>
            </section>


        </>
    );
}
