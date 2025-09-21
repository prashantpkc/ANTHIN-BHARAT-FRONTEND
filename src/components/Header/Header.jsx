import React from 'react';
import Logo from '../../assets/logo.jpeg';

const Header = () => {
  return (
    <nav className="bg-black bg-opacity-50 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img src={Logo} alt="Anthin Bharat" className="h-12 w-12 rounded-full" />
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              HOME
            </a>
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              VIDEOS
            </a>
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              BLOGS
            </a>
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              RESEARCH
            </a>
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              ABOUT US
            </a>
            <a href="#" className="text-orange-500 hover:text-orange-400 px-3 py-2 text-sm font-medium">
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
