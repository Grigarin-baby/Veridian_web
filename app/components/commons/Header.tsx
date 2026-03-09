'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../../context/LanguageContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ar', name: 'العربية' },
    { code: 'fr', name: 'Français' },
    { code: 'es', name: 'Español' }
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'py-3 bg-[rgb(var(--background))] shadow-sm' : 'py-5'
      }`}
    >
      <div className="common-container">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/Verdian_logo.png" 
              alt="Verdian Systems Logo"
              width={240}
              height={80}
              className="h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link 
              href="#about" 
              className="text-[rgb(var(--secondary))] hover:text-[rgb(var(--primary))] transition-colors duration-300"
            >
              {t.header.aiSolutions}
            </Link>
            <Link 
              href="#services" 
              className="text-[rgb(var(--secondary))] hover:text-[rgb(var(--primary))] transition-colors duration-300"
            >
              {t.header.atc}
            </Link>
            <Link 
              href="#ai-demo" 
              className="text-[rgb(var(--secondary))] hover:text-[rgb(var(--primary))] transition-colors duration-300"
            >
              {t.header.resourceAugmentation}
            </Link>
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="btn-primary flex items-center gap-2"
              >
                {languages.find(l => l.code === language)?.name}
                <svg className={`w-4 h-4 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isLangMenuOpen && (
                <div className={`absolute top-full mt-2 w-32 bg-white shadow-xl rounded-sm border border-gray-100 py-2 ${isRTL ? 'left-0' : 'right-0'}`}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-[rgb(var(--muted))] transition-colors ${language === lang.code ? 'text-[rgb(var(--primary))] font-bold' : 'text-gray-600'}`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:opacity-70 transition-opacity"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col space-y-1.5">
              <span className={`block h-px w-6 bg-current transform transition-transform duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`} />
              <span className={`block h-px w-6 bg-current transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`} />
              <span className={`block h-px w-6 bg-current transform transition-transform duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            </div>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[600px]' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col space-y-6 py-6 bg-[rgb(var(--background))] border-t border-[rgb(var(--muted))]">
            <Link href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-[rgb(var(--secondary))]">{t.header.aiSolutions}</Link>
            <Link href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-[rgb(var(--secondary))]">{t.header.atc}</Link>
            <Link href="#ai-demo" onClick={() => setIsMobileMenuOpen(false)} className="text-[rgb(var(--secondary))]">{t.header.resourceAugmentation}</Link>
            
            <div className="pt-4 border-t border-[rgb(var(--muted))]">
              <p className="text-xs text-gray-400 mb-2 px-2 uppercase tracking-widest">{t.header.switchLanguage}</p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2 text-sm rounded-sm border ${language === lang.code ? 'bg-[rgb(var(--primary))] text-white' : 'border-gray-200 text-gray-600'}`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
