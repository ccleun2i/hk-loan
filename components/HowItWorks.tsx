import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

// Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const StepIcon: React.FC<{ icon: React.ReactElement, step: number }> = ({ icon, step }) => (
    <div className="relative mb-4">
        <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent">
            {icon}
        </div>
        <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-brand-secondary text-white flex items-center justify-center font-bold text-sm">
            {step}
        </div>
    </div>
);


const HowItWorks: React.FC = () => {
    const { t } = useLocalization();
    
    return (
        <section id="how-it-works" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_how_it_works')}</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-10 text-center">
                    <div className="flex flex-col items-center p-6">
                        <StepIcon step={1} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>} />
                        <h3 className="text-xl font-semibold text-brand-blue mb-2">{t('step1_title')}</h3>
                        <p className="text-gray-600">{t('step1_desc')}</p>
                    </div>
                    <div className="flex flex-col items-center p-6">
                        <StepIcon step={2} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>} />
                        <h3 className="text-xl font-semibold text-brand-blue mb-2">{t('step2_title')}</h3>
                        <p className="text-gray-600">{t('step2_desc')}</p>
                    </div>
                    <div className="flex flex-col items-center p-6">
                        <StepIcon step={3} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
                        <h3 className="text-xl font-semibold text-brand-blue mb-2">{t('step3_title')}</h3>
                        <p className="text-gray-600">{t('step3_desc')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;