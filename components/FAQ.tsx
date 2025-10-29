
import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const FaqItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200 py-4">
            <button onClick={onClick} className="w-full flex justify-between items-center text-left text-lg font-medium text-brand-blue focus:outline-none">
                <span>{question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                <p className="text-gray-600">{answer}</p>
            </div>
        </div>
    );
};


const FAQ: React.FC = () => {
    const { t } = useLocalization();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        { q: 'faq_1_q', a: 'faq_1_a' },
        { q: 'faq_2_q', a: 'faq_2_a' },
        { q: 'faq_3_q', a: 'faq_3_a' },
        { q: 'faq_4_q', a: 'faq_4_a' },
    ];

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_faq')}</h2>
                </div>
                <div>
                    {faqs.map((faq, index) => (
                        <FaqItem 
                            key={index} 
                            question={t(faq.q)} 
                            answer={t(faq.a)} 
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
