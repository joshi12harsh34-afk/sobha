'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS } from '@/data/projectData';
import { useClickTracking } from '@/hooks/use-tracking';

export function Header() {
  const { trackClick, trackCall } = useClickTracking();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = NAV_LINKS.map(link => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
        
        trackClick('navigation_link_click', { linkName: href, linkHref: href });
        setIsMobileMenuOpen(false);
      }
    }
  };

  const isActive = (href: string) => {
    if (href === '#home' || href === '/') {
      return activeSection === 'home';
    }
    return activeSection === href.replace('#', '');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white shadow-lg'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              const targetElement = document.getElementById('home');
              if (targetElement) {
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                });
              }
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <Image
              src="/images/logo-removebg-preview.png"
              alt="SOBHA AURUM Logo"
              width={150}
              height={60}
              className="h-8 md:h-12 w-auto object-contain"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors hover:text-primary ${isActive(link.href)
                  ? isScrolled
                    ? 'text-primary'
                    : 'text-white border-b-2 border-white'
                  : isScrolled
                    ? 'text-gray-700'
                    : 'text-white/90'
                  }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328'}`}
              onClick={() => trackCall(process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328', { buttonType: 'header_call', location: 'desktop' })}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${isScrolled
                ? 'bg-primary text-white hover:bg-primary-dark'
                : 'bg-white text-primary hover:bg-gray-100'
                }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              trackClick('mobile_menu_toggle', { isOpen: !isMobileMenuOpen });
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled
              ? 'text-primary hover:bg-gray-100'
              : 'text-white hover:bg-white/10'
              }`}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ${isMobileMenuOpen
          ? 'opacity-100 visible translate-y-0'
          : 'opacity-0 invisible -translate-y-2'
          }`}
      >
        <nav className="container-custom py-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                handleNavClick(e, link.href);
                trackClick('navigation_link_click', { linkName: link.name, linkHref: link.href, location: 'mobile' });
              }}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive(link.href)
                ? 'bg-primary/10 text-primary'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={`tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328'}`}
            onClick={() => trackCall(process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328', { buttonType: 'header_call', location: 'mobile' })}
            className="flex items-center justify-center gap-2 px-4 py-3 mt-2 bg-primary text-white rounded-lg"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">Call Now</span>
          </a>
        </nav>
      </div>
    </header >
  );
}

export default Header;
