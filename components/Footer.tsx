
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
    const { t } = useLocalization();
    return (
        <footer className="bg-brand-blue text-white">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">HK Loan Compare</h3>
                        <p className="text-gray-300 max-w-xs">{t('footer_disclaimer')}</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-accent">Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-accent transition-colors">{t('footer_about')}</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">{t('footer_contact')}</a></li>
                            <li><a href="#faq" className="hover:text-accent transition-colors">{t('nav_faq')}</a></li>
                        </ul>
                    </div>
                    <div>
                         <h4 className="text-lg font-semibold mb-4 text-accent">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-accent transition-colors">{t('footer_privacy')}</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">{t('footer_terms')}</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-blue-800 pt-6 text-center text-sm text-gray-400">
                    <p>{t('footer_copyright')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
