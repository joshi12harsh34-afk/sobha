'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY_IMAGES } from '@/data/projectData';
import { useClickTracking } from '@/hooks/use-tracking';

export function GalleryClient() {
    const { trackClick, trackTabClick } = useClickTracking();
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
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

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedImage === null) return;

            const filteredImages =
                activeCategory === 'All'
                    ? GALLERY_IMAGES
                    : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

            const currentIndex = filteredImages.findIndex(
                (img) => img.id === selectedImage
            );

            if (e.key === 'Escape') {
                setSelectedImage(null);
            } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
                setSelectedImage(filteredImages[currentIndex - 1].id);
            } else if (
                e.key === 'ArrowRight' &&
                currentIndex < filteredImages.length - 1
            ) {
                setSelectedImage(filteredImages[currentIndex + 1].id);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImage, activeCategory]);

    const categories = ['All', ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category)))];

    const filteredImages =
        activeCategory === 'All'
            ? GALLERY_IMAGES
            : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

    const selectedImageData = GALLERY_IMAGES.find((img) => img.id === selectedImage);

    return (
        <>
            {/* Gallery Section */}
            <section id="gallery" className="section-padding bg-gray-50 pt-24">
                <div className="container-custom">
                    <div className="text-center mb-12 scroll-animate">
                        <span className="text-primary font-medium uppercase tracking-wider text-sm">
                            Visual Tour
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mt-2">
                            Explore Our Project
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Take a virtual tour of Eldeco 7 Peaks Residences and discover the
                            perfect blend of luxury and comfort.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-2 mb-10 scroll-animate">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    trackTabClick(`gallery_${category.toLowerCase()}_tab`, { category, location: 'gallery_section' });
                                    setActiveCategory(category);
                                }}
                                className={`px-6 py-2 rounded-full font-medium transition-all ${activeCategory === category
                                    ? 'bg-primary text-white'
                                    : 'bg-warm-white text-gray-700 hover:bg-warm-white-50 shadow-sm border border-border'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredImages.map((image, index) => (
                            <div
                                key={image.id}
                                className="scroll-animate group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-card hover:shadow-hover border border-border transition-all duration-300"
                                style={{ animationDelay: `${index * 100}ms` }}
                                onClick={() => setSelectedImage(image.id)}
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <ZoomIn className="w-10 h-10 text-white" />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                                    <span className="text-xs font-medium text-white/80 bg-white/20 px-2 py-1 rounded">
                                        {image.category}
                                    </span>
                                    <p className="text-white font-medium mt-1">{image.alt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* Lightbox */}
            {selectedImage !== null && selectedImageData && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                    onClick={() => setSelectedImage(null)}
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X className="w-8 h-8" />
                    </button>

                    {/* Previous Button */}
                    {filteredImages.findIndex((img) => img.id === selectedImage) > 0 && (
                        <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
                            onClick={(e) => {
                                e.stopPropagation();
                                const currentIndex = filteredImages.findIndex(
                                    (img) => img.id === selectedImage
                                );
                                setSelectedImage(filteredImages[currentIndex - 1].id);
                            }}
                        >
                            <ChevronLeft className="w-10 h-10" />
                        </button>
                    )}

                    {/* Next Button */}
                    {filteredImages.findIndex((img) => img.id === selectedImage) <
                        filteredImages.length - 1 && (
                            <button
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentIndex = filteredImages.findIndex(
                                        (img) => img.id === selectedImage
                                    );
                                    setSelectedImage(filteredImages[currentIndex + 1].id);
                                }}
                            >
                                <ChevronRight className="w-10 h-10" />
                            </button>
                        )}

                    {/* Image */}
                    <div
                        className="relative w-full max-w-5xl h-[80vh] px-4 md:px-16"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImageData.src}
                            alt={selectedImageData.alt}
                            fill
                            className="object-contain"
                            sizes="100vw"
                            quality={100}
                        />
                        <div className="text-center mt-4">
                            <span className="text-xs font-medium text-white/60 bg-white/10 px-2 py-1 rounded">
                                {selectedImageData.category}
                            </span>
                            <p className="text-white mt-2">{selectedImageData.alt}</p>
                        </div>
                    </div>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
                        {filteredImages.findIndex((img) => img.id === selectedImage) + 1} /{' '}
                        {filteredImages.length}
                    </div>
                </div>
            )}
        </>
    );
}
