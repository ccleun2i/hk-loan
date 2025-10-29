
import React from 'react';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-2" aria-label="Creswift Home">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <path d="M14.2201 4.31985C11.6801 2.80985 8.32006 3.24985 6.20006 5.36985C3.71006 7.85985 3.71006 11.8199 6.20006 14.3099C8.32006 16.4299 11.6801 16.8699 14.2201 15.3599L18.4101 19.5499C18.9601 20.0999 19.8401 20.0999 20.3901 19.5499C20.9401 18.9999 20.9401 18.1199 20.3901 17.5699L16.2001 13.3799C17.7101 10.8399 17.2701 7.47985 15.1501 5.35985L14.2201 4.31985Z" fill="url(#logo-gradient)" />
      <path d="M12 12L16.24 7.76" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="logo-gradient" x1="3.71006" y1="9.83984" x2="20.3901" y2="19.5499" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0033a0" />
          <stop offset="1" stopColor="#007a87" />
        </linearGradient>
      </defs>
    </svg>
    <span className="text-2xl font-bold text-brand-blue">
      Creswift
    </span>
  </div>
);

export default Logo;
