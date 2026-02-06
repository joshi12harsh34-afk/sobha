/** @type {import('next').NextConfig} */
const nextConfig = {
    // API routes enabled (static export removed)
    // Image optimization enabled
    images: {
        // Configure if you have specific image domains
        // domains: ['example.com'],
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        minimumCacheTTL: 60,
    },
    // Optimize production builds
    compress: true,
    poweredByHeader: false,
};

export default nextConfig;
