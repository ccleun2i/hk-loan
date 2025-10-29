
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Hero: React.FC = () => {
  const { t } = useLocalization();
  
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-brand-blue text-white h-[80vh] min-h-[500px] flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://picsum.photos/1600/900?grayscale&blur=2&random=1')" }}
      ></div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          {t('hero_title')} <span className="text-accent">{t('hero_subtitle')}</span>
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-gray-200 animate-fade-in-up">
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
    </section>
  );
};

export default Hero;
