
import React, { useState, useMemo } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const LoanCalculator: React.FC = () => {
    const { t } = useLocalization();
    const [loanAmount, setLoanAmount] = useState(100000);
    const [loanTerm, setLoanTerm] = useState(5);
    const [interestRate, setInterestRate] = useState(4.5);

    const monthlyPayment = useMemo(() => {
        const principal = loanAmount;
        const monthlyInterestRate = (interestRate / 100) / 12;
        const numberOfPayments = loanTerm * 12;

        if (principal <= 0 || monthlyInterestRate <= 0) {
            return 0;
        }

        const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments);
        const denominator = Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1;
        const payment = principal * (numerator / denominator);
        return payment;
    }, [loanAmount, loanTerm, interestRate]);

    const totalInterest = useMemo(() => {
        const totalPaid = monthlyPayment * loanTerm * 12;
        return totalPaid > loanAmount ? totalPaid - loanAmount : 0;
    }, [monthlyPayment, loanAmount, loanTerm]);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD' }).format(value);
    };

    return (
        <section id="calculator" className="py-20 bg-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">{t('section_title_calculator')}</h2>
                </div>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 bg-white p-8 rounded-xl shadow-lg">
                    {/* Input Section */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">{t('calculator_loan_amount')}</label>
                            <input 
                                type="text" 
                                value={`HK$ ${loanAmount.toLocaleString()}`} 
                                readOnly 
                                className="w-full text-2xl font-bold p-3 bg-gray-100 rounded-md text-right text-brand-blue"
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
                            <label className="block text-gray-700 font-medium mb-2">{t('calculator_loan_term')}</label>
                            <input 
                                type="text" 
                                value={`${loanTerm} ${t('calculator_loan_term').includes('年') ? '年' : 'Years'}`} 
                                readOnly 
                                className="w-full text-2xl font-bold p-3 bg-gray-100 rounded-md text-right text-brand-blue"
                            />
                            <input 
                                type="range" 
                                min="1" 
                                max="10" 
                                step="1" 
                                value={loanTerm}
                                onChange={(e) => setLoanTerm(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">{t('calculator_interest_rate')}</label>
                             <input 
                                type="text" 
                                value={`${interestRate.toFixed(2)} %`} 
                                readOnly 
                                className="w-full text-2xl font-bold p-3 bg-gray-100 rounded-md text-right text-brand-blue"
                            />
                            <input 
                                type="range" 
                                min="1" 
                                max="15" 
                                step="0.05" 
                                value={interestRate}
                                onChange={(e) => setInterestRate(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"
                            />
                        </div>
                    </div>

                    {/* Output Section */}
                    <div className="bg-brand-blue text-white rounded-lg p-8 flex flex-col justify-center items-center text-center">
                        <div className="mb-6">
                            <h4 className="text-lg text-accent font-semibold">{t('calculator_monthly_payment')}</h4>
                            <p className="text-4xl lg:text-5xl font-bold">{formatCurrency(monthlyPayment)}</p>
                        </div>
                        <div>
                             <h4 className="text-base text-gray-300">{t('calculator_total_interest')}</h4>
                            <p className="text-2xl font-semibold">{formatCurrency(totalInterest)}</p>
                        </div>
                        <button className="mt-8 w-full bg-accent hover:bg-yellow-400 text-brand-blue font-bold py-3 px-6 rounded-full transition-transform duration-300 ease-in-out hover:scale-105">
                            {t('calculator_cta')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LoanCalculator;
