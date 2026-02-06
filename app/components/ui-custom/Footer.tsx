'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import { PROJECT_INFO, FOOTER_LINKS } from '@/data/projectData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" onClick={(e) => handleFooterLinkClick(e, '#home')} className="flex items-center gap-2 mb-4 cursor-pointer">
              <Image
                src="/images/logo-removebg-preview.png"
                alt="SOBHA AURUM Logo"
                width={120}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-gray-400 text-sm mb-4">
              Luxury 2 BR, 3 BR & 4 BR apartments in Sector-01, Greater
              Noida. Where Location, Elevation & Perfection Come Together.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="font-medium text-primary">RERA:</span>
              <span>{PROJECT_INFO.reraNumber}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleFooterLinkClick(e, link.href)}
                    className="text-gray-400 hover:text-primary transition-colors text-sm cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${PROJECT_INFO.contact.phone}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>{PROJECT_INFO.contact.phone}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{PROJECT_INFO.contact.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-4">
          <p className="text-xs text-gray-500 text-center">
            This website is for informational purposes only. All images are
            artistic impressions. Prices and specifications are subject to
            change without notice. Please verify all details with our sales team
            before making any decisions.
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} SOBHAof Greater Noida. All rights
              reserved.
            </p>
            <p className="text-sm text-gray-400">
              A project by{' '}
              <span className="text-primary font-medium">
                {PROJECT_INFO.developer}
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
