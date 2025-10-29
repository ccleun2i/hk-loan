import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Hero: React.FC = () => {
  const { t } = useLocalization();
  
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-brand-blue text-white flex items-center overflow-hidden" style={{ height: '90vh', minHeight: '600px' }}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
      ></div>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/80 to-transparent"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
              {t('hero_title')} <span className="text-accent">{t('hero_subtitle')}</span>
            </h1>
            <p className="text-lg lg:text-xl max-w-xl mx-auto md:mx-0 mb-8 text-gray-200 animate-fade-in-up">
              {t('hero_description')}
            </p>
            <button 
              onClick={scrollToCalculator}
              className="bg-accent text-brand-blue font-bold text-lg py-4 px-8 rounded-full transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-yellow-400 animate-fade-in-up"
              style={{ animationDelay: '0.5s' }}
            >
              {t('hero_cta')}
            </button>
          </div>

          {/* Right Column: Animated Graphic */}
          <div className="hidden md:flex justify-center items-center">
            <div className="relative w-96 h-96 animate-float">
                <div className="absolute top-0 left-10 w-48 h-48 bg-accent/20 rounded-full filter blur-xl opacity-70"></div>
                <div className="absolute bottom-0 right-10 w-64 h-64 bg-brand-secondary/20 rounded-full filter blur-xl opacity-70"></div>
                
                <svg className="relative z-10 w-full h-full text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 80 L35 50 L50 65 L80 35" stroke="url(#lineGrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="20" cy="80" r="4" fill="#ffc72c" />
                    <circle cx="35" cy="50" r="4" fill="#ffc72c" />
                    <circle cx="50"cy="65" r="4" fill="#ffc72c" />
                    <circle cx="80" cy="35" r="4" fill="#ffc72c" />

                    <path d="M15 85 H85" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M15 20 V85" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round"/>

                    <defs>
                        <linearGradient id="lineGrad" x1="20" y1="80" x2="80" y2="35" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#ffc72c"/>
                            <stop offset="1" stopColor="#007a87"/>
                        </linearGradient>
                    </defs>
                </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
