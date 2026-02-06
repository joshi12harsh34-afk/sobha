'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Check, ArrowRight } from 'lucide-react';
import { APARTMENT_TYPES, SEO_KEYWORDS } from '@/data/projectData';
import { useEnquiryForm } from '@/components/ui-custom/EnquiryFormContext';
import { useClickTracking } from '@/hooks/use-tracking';

export function PriceListClient() {
    const { openForm } = useEnquiryForm();
    const { trackClick, trackCall } = useClickTracking();

    const handleScheduleVisit = () => {
        trackClick('schedule_visit_button_click', { location: 'price_list_page' });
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


    return (
        <>
            {/* Price Cards Section */}
            <section id="price-list" className="section-padding bg-warm-white pt-24">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Pricing
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Apartment Pricing
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Choose from our range of thoughtfully designed apartments that
                            suit your lifestyle and budget
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {APARTMENT_TYPES.map((apartment, index) => (
                            <div
                                key={apartment.id}
                                className="scroll-animate group relative overflow-hidden rounded-xl shadow-card hover:shadow-hover border border-border transition-all duration-300 flex flex-col h-full"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Top Section - White */}
                                <div className="bg-warm-white p-6 text-center flex-1 flex flex-col">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        {apartment.type}
                                    </h3>
                                    <p className="text-primary font-bold text-xl mb-2">
                                        Area: {apartment.area} {apartment.areaUnit}
                                    </p>
                                    <p className="text-gray-600 text-sm mt-auto">{apartment.description}</p>
                                </div>

                                {/* Features */}
                                <div className="bg-warm-white-50 px-6 py-4">
                                    <ul className="space-y-2">
                                        {apartment.features.slice(0, 3).map((feature, i) => (
                                            <li
                                                key={i}
                                                className="flex items-center gap-2 text-sm text-gray-600"
                                            >
                                                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Bottom Section - Green Gradient */}
                                <div className="price-card-gradient p-6 text-center text-white mt-auto">
                                    <p className="text-sm text-white/80 mb-1">STARTING PRICE</p>
                                    <p className="text-2xl font-bold mb-4">{apartment.price}</p>
                                    <a
                                        href={`tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328'}`}
                                        onClick={() => trackCall(process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328', { location: 'price_card', apartmentType: apartment.type, buttonType: 'request_price' })}
                                        className="inline-flex items-center gap-2 bg-warm-white text-primary px-6 py-2 rounded-full font-medium hover:bg-warm-white-50 transition-colors w-full justify-center"
                                    >
                                        <Phone className="w-4 h-4" />
                                        Request Price
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Note */}
                    <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg scroll-animate">
                        <p className="text-sm text-yellow-800">
                            <strong>Note:</strong> Prices mentioned are indicative and subject
                            to change without prior notice. Please contact our sales team for
                            the most current pricing and availability. GST and other
                            applicable charges are extra.
                        </p>
                    </div>
                </div>
            </section>


        </>
    );
}
