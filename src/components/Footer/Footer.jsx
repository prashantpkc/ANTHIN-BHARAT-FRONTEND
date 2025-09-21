import React from 'react';
import Logo from '../../assets/logo.jpeg';

const Footer = () => {
  return (
    <footer className="bg-black bg-opacity-70 border-t border-orange-400 relative z-10">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <img src={Logo} alt="Anthin Bharat" className="h-16 w-16 rounded-full" />
          </div>
          <p className="text-orange-500 text-lg font-bold mb-2">अंतहीन भारत</p>
          <p className="text-red-800 text-sm">
            &copy; 2024 अंतहीन भारत. सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
