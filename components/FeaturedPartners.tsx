
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const PartnerLogo: React.FC<{ name: string; imageUrl: string }> = ({ name, imageUrl }) => (
    <div className="flex justify-center items-center p-4">
        <img src={imageUrl} alt={name} className="h-10 sm:h-12 filter grayscale hover:grayscale-0 transition-all duration-300" />
    </div>
);

const FeaturedPartners: React.FC = () => {
    const { t } = useLocalization();

    const partners = [
        { name: "Bank A", imageUrl: "https://picsum.photos/150/50?random=10" },
        { name: "Bank B", imageUrl: "https://picsum.photos/150/50?random=11" },
        { name: "Lender C", imageUrl: "https://picsum.photos/150/50?random=12" },
        { name: "Finance D", imageUrl: "https://picsum.photos/150/50?random=13" },
        { name: "Institution E", imageUrl: "https://picsum.photos/150/50?random=14" },
        { name: "Credit F", imageUrl: "https://picsum.photos/150/50?random=15" },
    ];

    return (
        <section className="py-20 bg-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_partners')}</h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{t('partners_desc')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {partners.map(partner => (
                        <PartnerLogo key={partner.name} name={partner.name} imageUrl={partner.imageUrl} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPartners;
