
import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import type { Language } from '../types';
import Logo from './Logo';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLocalization();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo />
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a onClick={() => scrollToSection('how-it-works')} className="text-gray-600 hover:text-brand-blue cursor-pointer transition-colors">{t('nav_how_it_works')}</a>
            <a onClick={() => scrollToSection('calculator')} className="text-gray-600 hover:text-brand-blue cursor-pointer transition-colors">{t('nav_calculator')}</a>
            <a onClick={() => scrollToSection('why-us')} className="text-gray-600 hover:text-brand-blue cursor-pointer transition-colors">{t('nav_why_us')}</a>
            <a onClick={() => scrollToSection('application-form')} className="text-gray-600 hover:text-brand-blue cursor-pointer transition-colors">{t('nav_apply_now')}</a>
            <a onClick={() => scrollToSection('faq')} className="text-gray-600 hover:text-brand-blue cursor-pointer transition-colors">{t('nav_faq')}</a>
          </nav>
          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-gray-300 rounded-full">
              <button onClick={() => handleLanguageChange('en')} className={`px-3 py-1 text-sm rounded-full ${language === 'en' ? 'bg-brand-blue text-white' : 'text-gray-600'}`}>EN</button>
              <button onClick={() => handleLanguageChange('zh-HK')} className={`px-3 py-1 text-sm rounded-full ${language === 'zh-HK' ? 'bg-brand-blue text-white' : 'text-gray-600'}`}>繁</button>
            </div>
            <button onClick={() => scrollToSection('calculator')} className="hidden sm:block bg-accent hover:bg-yellow-400 text-brand-blue font-bold py-2 px-4 rounded-full transition-transform duration-300 ease-in-out hover:scale-105">
              {t('nav_compare_loans')}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;