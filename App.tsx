
import React from 'react';
import { LocalizationProvider } from './hooks/useLocalization';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import LoanCalculator from './components/LoanCalculator';
import WhyChooseUs from './components/WhyChooseUs';
import ApplicationForm from './components/ApplicationForm';
import FeaturedPartners from './components/FeaturedPartners';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <LocalizationProvider>
      <div className="bg-gray-50 text-gray-800 font-sans">
        <Header />
        <main>
          <Hero />
          <HowItWorks />
          <LoanCalculator />
          <WhyChooseUs />
          <ApplicationForm />
          <FeaturedPartners />
          <Testimonials />
          <FAQ />
        </main>
        <Footer />
      </div>
    </LocalizationProvider>
  );
};

export default App;