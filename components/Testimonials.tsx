
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const TestimonialCard: React.FC<{ quote: string; author: string; avatarUrl: string }> = ({ quote, author, avatarUrl }) => (
    <div className="bg-white rounded-lg shadow-lg p-8 h-full flex flex-col">
        <div className="flex-grow mb-4">
            <p className="text-gray-600 italic">"{quote}"</p>
        </div>
        <div className="flex items-center">
            <img src={avatarUrl} alt={author} className="w-12 h-12 rounded-full mr-4" />
            <div>
                <p className="font-bold text-brand-blue">{author}</p>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const { t } = useLocalization();

    const testimonials = [
        {
            quote: t('testimonial_1_quote'),
            author: t('testimonial_1_author'),
            avatarUrl: 'https://picsum.photos/100/100?random=20'
        },
        {
            quote: t('testimonial_2_quote'),
            author: t('testimonial_2_author'),
            avatarUrl: 'https://picsum.photos/100/100?random=21'
        },
        {
            quote: t('testimonial_3_quote'),
            author: t('testimonial_3_author'),
            avatarUrl: 'https://picsum.photos/100/100?random=22'
        }
    ];

    return (
        <section className="py-20 bg-brand-blue/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_testimonials')}</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} quote={testimonial.quote} author={testimonial.author} avatarUrl={testimonial.avatarUrl} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
