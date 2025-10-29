
import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const InputField: React.FC<{ id: string; label: string; type: string; placeholder: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; }> = 
    ({ id, label, type, placeholder, value, onChange, required }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input 
            type={type} 
            id={id} 
            name={id}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue" 
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
        />
    </div>
);

const ApplicationForm: React.FC = () => {
    const { t } = useLocalization();
    const [fullName, setFullName] = useState('');
    const [hkid, setHkid] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [loanAmount, setLoanAmount] = useState(100000);
    const [loanPurpose, setLoanPurpose] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreed) {
            alert(t('form_agree_terms_alert'));
            return;
        }
        setSubmissionStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setSubmissionStatus('success');
        }, 1500);
    };

    if (submissionStatus === 'success') {
        return (
            <section id="application-form" className="py-20 bg-gray-100">
                <div className="container mx-auto px-6 max-w-2xl text-center">
                    <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg">
                        <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <h2 className="text-3xl font-bold text-brand-blue mb-3">{t('form_success_title')}</h2>
                        <p className="text-gray-600">{t('form_success_message')}</p>
                    </div>
                </div>
            </section>
        );
    }
    
    return (
        <section id="application-form" className="py-20 bg-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_application_form')}</h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{t('form_subtitle')}</p>
                </div>
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField id="fullName" label={t('form_full_name')} type="text" placeholder={t('form_full_name_placeholder')} value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                            <InputField id="hkid" label={t('form_hkid')} type="text" placeholder={t('form_hkid_placeholder')} value={hkid} onChange={(e) => setHkid(e.target.value)} required />
                            <InputField id="phone" label={t('form_phone')} type="tel" placeholder={t('form_phone_placeholder')} value={phone} onChange={(e) => setPhone(e.target.value)} required />
                            <InputField id="email" label={t('form_email')} type="email" placeholder={t('form_email_placeholder')} value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        
                        <div>
                            <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700 mb-1">{t('form_loan_amount')}</label>
                            <input 
                                type="text" 
                                id="loanAmount" 
                                value={`HK$ ${loanAmount.toLocaleString()}`} 
                                readOnly 
                                className="w-full text-lg font-bold p-3 bg-gray-100 rounded-md text-brand-blue"
                            />
                            <input 
                                type="range" 
                                min="10000" 
                                max="2000000" 
                                step="10000" 
                                value={loanAmount}
                                onChange={(e) => setLoanAmount(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"
                            />
                        </div>

                        <div>
                            <label htmlFor="loanPurpose" className="block text-sm font-medium text-gray-700 mb-1">{t('form_loan_purpose')}</label>
                            <select 
                                id="loanPurpose" 
                                name="loanPurpose"
                                value={loanPurpose}
                                onChange={(e) => setLoanPurpose(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"
                            >
                                <option value="" disabled>{t('form_loan_purpose')}</option>
                                <option value="personal">{t('form_purpose_personal')}</option>
                                <option value="debt">{t('form_purpose_debt')}</option>
                                <option value="business">{t('form_purpose_business')}</option>
                                <option value="renovation">{t('form_purpose_renovation')}</option>
                                <option value="other">{t('form_purpose_other')}</option>
                            </select>
                        </div>

                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input 
                                    id="terms" 
                                    name="terms" 
                                    type="checkbox" 
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="focus:ring-brand-secondary h-4 w-4 text-brand-secondary border-gray-300 rounded" 
                                />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="terms" className="text-gray-600">{t('form_terms_agreement')}</label>
                            </div>
                        </div>

                        <div>
                            <button 
                                type="submit" 
                                disabled={submissionStatus === 'submitting'}
                                className="w-full bg-accent hover:bg-yellow-400 text-brand-blue font-bold py-3 px-6 rounded-full transition-transform duration-300 ease-in-out hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
                            >
                                {submissionStatus === 'submitting' ? t('form_submitting_button') : t('form_submit_button')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ApplicationForm;
