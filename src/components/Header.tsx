import React, { useState, useEffect } from 'react';
import { Phone, Mail, Clock } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if currently open (11am-11pm daily)
  const now = new Date();
  const currentHour = now.getHours();
  const isCurrentlyOpen = currentHour >= 11 && currentHour < 23;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-stone-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 text-orange-500">
              <svg viewBox="0 0 24 24" fill="currentColor" className="animate-pulse">
                <path d="M12 2c-1.5 0-2.5 1.5-3.5 3-1 1.5-2 3.5-2 5.5 0 3.5 2.5 6.5 6 6.5s6-3 6-6.5c0-2-1-4-2-5.5-1-1.5-2-3-3.5-3z"/>
                <path d="M12 18c-2 0-3.5-1.5-3.5-3.5 0-1 0.5-2 1-2.5 0.5-0.5 1-1 1.5-1s1 0.5 1.5 1c0.5 0.5 1 1.5 1 2.5 0 2-1.5 3.5-3.5 3.5z" fill="currentColor" fillOpacity="0.7"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-white">THE BONFIRE</span>
          </div>

          {/* Status Indicator */}
          <div className="hidden sm:flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
              isCurrentlyOpen 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              <Clock className="w-4 h-4" />
              <span>{isCurrentlyOpen ? 'Open Now' : 'Closed'}</span>
            </div>
            
            <a 
              href="tel:902-474-3076" 
              className="flex items-center space-x-1 text-white hover:text-orange-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">902-474-3076</span>
            </a>
            
            <a 
              href="mailto:bonfirehalifax@gmail.com" 
              className="flex items-center space-x-1 text-white hover:text-orange-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden md:inline">Email</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden text-white p-2"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={`w-full h-0.5 bg-current transition-transform ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-full h-0.5 bg-current transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
              <div className={`w-full h-0.5 bg-current transition-transform ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="sm:hidden bg-stone-900/95 backdrop-blur-sm border-t border-stone-700">
            <div className="px-4 py-6 space-y-4">
              <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                isCurrentlyOpen 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                <Clock className="w-4 h-4" />
                <span className="font-medium">{isCurrentlyOpen ? 'Open Now' : 'Closed'} - 11am-11pm Daily</span>
              </div>
              
              <a 
                href="tel:902-474-3076" 
                className="flex items-center space-x-3 text-white hover:text-orange-300 py-2"
              >
                <Phone className="w-5 h-5" />
                <span>902-474-3076</span>
              </a>
              
              <a 
                href="mailto:bonfirehalifax@gmail.com" 
                className="flex items-center space-x-3 text-white hover:text-orange-300 py-2"
              >
                <Mail className="w-5 h-5" />
                <span>bonfirehalifax@gmail.com</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;