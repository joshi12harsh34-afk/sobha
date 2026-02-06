'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { ContactForm } from '@/components/ui-custom/ContactForm';
import { PROJECT_INFO, SEO_KEYWORDS } from '@/data/projectData';
import { useClickTracking } from '@/hooks/use-tracking';

export function ContactClient() {
    const { trackCall, trackClick } = useClickTracking();
    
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

    const contactMethods = [
        {
            icon: Phone,
            title: 'Phone',
            value: PROJECT_INFO.contact.phone,
            href: `tel:${PROJECT_INFO.contact.phone}`,
            description: 'Call us for immediate assistance',
        },
        {
            icon: MapPin,
            title: 'Address',
            value: PROJECT_INFO.contact.address,
            href: '#',
            description: 'Visit our sales office',
        },
        {
            icon: Clock,
            title: 'Working Hours',
            value: '9:00 AM - 6:00 PM',
            href: '#',
            description: 'Open all days of the week',
        },
    ];

    return (
        <>
            {/* Contact Info Cards */}
            <section id="contact" className="section-padding bg-gray-50 pt-24">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Get in Touch
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            We're Here to Help
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Reach out to us through any of the following channels. Our team
                            will respond within 24 hours.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactMethods.map((method, index) => (
                            <a
                                key={index}
                                href={method.href}
                                className="scroll-animate bg-warm-white rounded-xl p-6 shadow-card hover:shadow-hover transition-all group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <method.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                    {method.title}
                                </h3>
                                <p className="text-primary font-medium mb-2">{method.value}</p>
                                <p className="text-gray-600 text-sm">{method.description}</p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="section-padding bg-warm-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="scroll-animate">
                            <span className="text-primary font-medium uppercase tracking-wider text-sm">
                                Enquiry Form
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2 mb-6">
                                Send Us a Message
                            </h2>
                            <p className="text-gray-600 mb-8">
                                Fill in the form below and our sales team will get back to you
                                with detailed information about the project.
                            </p>
                            <ContactForm showProjectSelect={true} />
                        </div>

                        {/* Map & Additional Info */}
                        <div className="scroll-animate space-y-8">
                            {/* Map */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    Our Location
                                </h3>
                                <div className="rounded-xl overflow-hidden shadow-card">
                                    <iframe
                                        src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.9999999999995!2d${process.env.NEXT_PUBLIC_MAP_LONGITUDE || '77.5030'}!3d${process.env.NEXT_PUBLIC_MAP_LATITUDE || '28.4744'}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI4JzI3LjgiTiA3N8KwMzAnMTAuOCJF!5e0!3m2!1sen!2sin!4v1234567890`}
                                        width="100%"
                                        height="300"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Eldeco 7 Peaks Residences Office Location"
                                    />
                                </div>
                            </div>

                            {/* Why Choose Us */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    Why Contact Us?
                                </h3>
                                <ul className="space-y-3">
                                    {[
                                        'Get exclusive pricing and offers',
                                        'Schedule a personalized site visit',
                                        'Receive detailed project brochures',
                                        'Get assistance with home loan options',
                                        'Learn about current availability',
                                        'Understand payment plans and options',
                                    ].map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Site Visit CTA Section */}


            {/* FAQ Section
            <section className="section-padding bg-warm-white">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            FAQ
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {[
                            {
                                q: 'How can I schedule a site visit?',
                                a: 'You can schedule a site visit by calling our sales team, filling the enquiry form, or visiting our site office directly.',
                            },
                            {
                                q: 'What are the working hours?',
                                a: 'Our sales office is open from 9:00 AM to 6:00 PM, all days of the week including weekends.',
                            },
                            {
                                q: 'Do you provide home loan assistance?',
                                a: 'Yes, we have tie-ups with leading banks and can assist you with the entire home loan process.',
                            },
                            {
                                q: 'Can I get a brochure of the project?',
                                a: 'Yes, you can download the brochure from our website or request a physical copy at our sales office.',
                            },
                            {
                                q: 'Is there a waiting list for bookings?',
                                a: 'Please contact our sales team for current availability and booking status.',
                            },
                            {
                                q: 'What documents are required for booking?',
                                a: 'You will need identity proof, address proof, PAN card, and passport-sized photographs for booking.',
                            },
                        ].map((faq, index) => (
                            <div
                                key={index}
                                className="scroll-animate bg-gray-50 rounded-xl p-6"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                                <p className="text-gray-600 text-sm">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}


        </>
    );
}
