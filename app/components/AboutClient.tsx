'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Award, Users, Calendar, Shield } from 'lucide-react';
import { PROJECT_INFO, SEO_KEYWORDS } from '@/data/projectData';

export function AboutClient() {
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

    const specifications = [
        { label: 'Project Name', value: PROJECT_INFO.name },
        { label: 'Developer', value: PROJECT_INFO.developer },
        { label: 'Location', value: PROJECT_INFO.location },
        { label: 'RERA Number', value: PROJECT_INFO.reraNumber },
        { label: 'Total Area', value: PROJECT_INFO.totalArea },
        { label: 'Total Towers', value: PROJECT_INFO.totalTowers.toString() },
        { label: 'Total Units', value: PROJECT_INFO.totalUnits.toString() },
        { label: 'Units Per Floor', value: PROJECT_INFO.apartmentsPerFloor.toString() },
        { label: 'Launched Date', value: PROJECT_INFO.possessionDate },
        { label: 'Configuration', value: '2 BR, 3 BR & 4 BR' },
    ];

    const features = [
        {
            icon: Shield,
            title: 'RERA Approved',
            description: 'Fully compliant with RERA regulations for your peace of mind',
        },
        {
            icon: Award,
            title: '560+ Landmark Projects',
            description: 'India\'s Only Backward-Integrated Real Estate Company',
        },
        {
            icon: Users,
            title: 'Trusted Developer',
            description: 'SOBHA - India\'s most trusted and admired developer',
        },
        {
            icon: Calendar,
            title: 'On-time Delivery',
            description: '1,456 Quality Checks Before Handover - Every single time',
        },
    ];

    return (
        <>
            {/* About Content Section */}
            <section id="about" className="section-padding bg-warm-white pt-24">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left - Image */}
                        <div className="scroll-animate">
                            <div className="relative aspect-[4/3]">
                                <Image
                                    src="/images/living-room.jpg"
                                    alt="SOBHAPremium Living Room Interior"
                                    fill
                                    className="rounded-2xl shadow-card object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-lg border border-white/20">
                                    <p className="text-4xl font-bold">560+</p>
                                    <p className="text-sm text-white/80">Projects Delivered</p>
                                </div>
                            </div>
                        </div>

                        {/* Right - Content */}
                        <div className="scroll-animate">
                            <span className="text-primary font-medium uppercase tracking-wider text-sm">
                                About Project
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2 mb-4">
                                Experience Luxury Living at Its Finest
                            </h2>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    SOBHA is a globally acclaimed real estate brand making its grand debut in Sector-01, Greater Noida.
                                    Because luxury is not just about buildings—it's about trust, precision & timeless legacy.
                                    SOBHA's global footprint and its unique backward integration model, which is a case study at
                                    the Harvard Business School, guarantees unmatched craftsmanship, transparency that builds trust,
                                    and on-time delivery – every single time.
                                </p>
                                <p>
                                    With 560+ landmark projects delivered, in-house manufacturing (Concrete, Interiors, Glazing & Metal Works),
                                    technicians trained by German experts, 1,456 quality checks before handover, 230+ awards for quality & excellence,
                                    and presence in 27 cities across 14 states, SOBHA has built a legacy of excellence that stands the test of time.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 mt-8">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3 bg-warm-white-50 p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-all">
                                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                            <feature.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 text-sm">
                                                {feature.title}
                                            </h4>
                                            <p className="text-xs text-gray-600 mt-1">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specifications Section */}
            <section className="section-padding bg-warm-white-50">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Specifications
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Project Specifications
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specifications.map((spec, index) => (
                            <div
                                key={index}
                                className="scroll-animate bg-warm-white rounded-xl p-6 shadow-card border border-border hover:shadow-hover transition-all"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <p className="text-sm text-gray-500 mb-1">{spec.label}</p>
                                <p className="text-lg font-semibold text-gray-900">{spec.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Features
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Key Features & Highlights
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="scroll-animate">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Structure & Design
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    'Earthquake-resistant RCC frame structure',
                                    'Premium exterior facade with weatherproof paint',
                                    'Double-height entrance lobby in each tower',
                                    'High-speed elevators in all towers',
                                    'Dedicated service elevators',
                                    '24/7 power backup for common areas',
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="scroll-animate">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Interior Specifications
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    'Vitrified tiles in living and dining areas',
                                    'Wooden flooring in master bedroom',
                                    'Modular kitchen with chimney and hob',
                                    'Premium sanitary ware in bathrooms',
                                    'Concealed copper wiring with modular switches',
                                    'Home automation features in select units',
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="scroll-animate">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Security Features
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    '24/7 security with CCTV surveillance',
                                    'Video door phones in all apartments',
                                    'Intercom facility',
                                    'Access control at main entrance',
                                    'Fire detection and suppression systems',
                                    'Trained security personnel',
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="scroll-animate">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Sustainability Features
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    'Rainwater harvesting system',
                                    'Sewage treatment plant',
                                    'Solar power for common areas',
                                    'Energy-efficient LED lighting',
                                    'Waste management system',
                                    'Landscaped gardens with native plants',
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Developer Section */}

        </>
    );
}
