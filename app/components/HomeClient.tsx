'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Building2,
    Maximize,
    LayoutGrid,
    Building,
    HomeIcon,
    MapPin,
    DoorOpen,
    Sparkles,
    ArrowRight,
    Phone,
    Check,
} from 'lucide-react';
import { useEnquiryForm } from '@/components/ui-custom/EnquiryFormContext';
import { useClickTracking } from '@/hooks/use-tracking';
import {
    PROJECT_INFO,
    APARTMENT_TYPES,
    PROJECT_HIGHLIGHTS,
    AMENITIES,
    LOCATION_ADVANTAGES,
} from '@/data/projectData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Building2,
    Maximize,
    LayoutGrid,
    Building,
    HomeIcon,
    MapPin,
    DoorOpen,
    Sparkles,
};

export function HomeClient() {
    const heroRef = useRef<HTMLDivElement>(null);
    const { openForm } = useEnquiryForm();
    const { trackClick, trackCall } = useClickTracking();

    const handleScheduleVisit = () => {
        trackClick('schedule_visit_button_click', { location: 'home_page' });
        openForm('schedule');
    };

    useEffect(() => {
        // Intersection Observer for scroll animations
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

    return (
        <>
            {/* Hero Section */}
            <section id="home" ref={heroRef} className="relative min-h-screen flex items-end">
                {/* Background Video */}
                <div className="absolute inset-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src="/images/Aurum-Lp-Without-Rera_lowress-1.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 hero-overlay" />
                </div>

                {/* Hero Content - Bottom Left */}
                <div className="pb-3 pl-2 md:pl-6">
                    <div className="max-w-2xl">
                        {/* Left Content */}
                        <div className="text-white space-y-4 md:space-y-6 animate-fade-in-up">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                                <span className="text-sm font-medium">🚨 NEW LAUNCH - Launching February 2026</span>
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight text-left">
                                {PROJECT_INFO.name}
                            </h1>



                            <div className="flex flex-wrap gap-4 justify-start">
                                <button
                                    onClick={handleScheduleVisit}
                                    className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                                >
                                    <Phone className="w-5 h-5" />
                                    Book a Site Visit
                                </button>
                                <a
                                    href="#price-list"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const targetElement = document.getElementById('price-list');
                                        if (targetElement) {
                                            const headerOffset = 80;
                                            const elementPosition = targetElement.getBoundingClientRect().top;
                                            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                                            window.scrollTo({
                                                top: offsetPosition,
                                                behavior: 'smooth'
                                            });
                                        }
                                        trackClick('view_price_list_button_click', { location: 'hero_section' });
                                    }}
                                    className="inline-flex items-center gap-2 bg-gray-800/80 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700/80 transition-colors cursor-pointer backdrop-blur-sm"
                                >
                                    View Price List
                                    <ArrowRight className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <div className="w-1.5 h-3 bg-white/50 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Key Highlights Section */}
            <section className="section-padding bg-warm-white-50">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Highlights
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Discover the Finest Features
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Experience luxury living with thoughtfully designed features that
                            elevate your lifestyle
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {PROJECT_HIGHLIGHTS.map((highlight, index) => {
                            const IconComponent = iconMap[highlight.icon] || Building2;
                            return (
                                <div
                                    key={index}
                                    className="scroll-animate bg-warm-white rounded-xl p-6 shadow-card border border-border hover:border-primary transition-all"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                                        <IconComponent className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        {highlight.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{highlight.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Price Section */}







        </>
    );
}
