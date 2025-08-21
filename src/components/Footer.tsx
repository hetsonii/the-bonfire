import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Mission */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 text-orange-500">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 2c-1.5 0-2.5 1.5-3.5 3-1 1.5-2 3.5-2 5.5 0 3.5 2.5 6.5 6 6.5s6-3 6-6.5c0-2-1-4-2-5.5-1-1.5-2-3-3.5-3z"/>
                  <path d="M12 18c-2 0-3.5-1.5-3.5-3.5 0-1 0.5-2 1-2.5 0.5-0.5 1-1 1.5-1s1 0.5 1.5 1c0.5 0.5 1 1.5 1 2.5 0 2-1.5 3.5-3.5 3.5z" fill="currentColor" fillOpacity="0.7"/>
                </svg>
              </div>
              <span className="text-2xl font-bold">THE BONFIRE</span>
            </div>
            <p className="text-stone-300 mb-6 leading-relaxed">
              A tip-free, profit-sharing local pub where comfort food meets community values. 
              Creating a fair, inclusive space for everyone in Halifax.
            </p>
            <div className="flex items-center space-x-2 text-orange-300">
              <Heart className="w-5 h-5" />
              <span className="text-sm">Made with love for our community</span>
            </div>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <a
                href="tel:902-474-3076"
                className="flex items-center space-x-3 text-stone-300 hover:text-orange-300 transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>902-474-3076</span>
              </a>
              
              <a
                href="mailto:bonfirehalifax@gmail.com"
                className="flex items-center space-x-3 text-stone-300 hover:text-orange-300 transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>bonfirehalifax@gmail.com</span>
              </a>
              
              <div className="flex items-start space-x-3 text-stone-300">
                <MapPin className="w-5 h-5 mt-0.5" />
                <div>
                  <p>2394 Robie St</p>
                  <p>Halifax, NS</p>
                  <p className="text-sm text-stone-400">On The Commons</p>
                </div>
              </div>
            </div>
          </div>

          {/* Values & Hours */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Our Values</h3>
            <div className="space-y-4 mb-8">
              <div className="bg-stone-800 rounded-lg p-4">
                <h4 className="font-semibold text-orange-300 mb-2">Tip-Free</h4>
                <p className="text-sm text-stone-300">Fair wages from day one</p>
              </div>
              <div className="bg-stone-800 rounded-lg p-4">
                <h4 className="font-semibold text-orange-300 mb-2">Profit-Sharing</h4>
                <p className="text-sm text-stone-300">50% shared with our team</p>
              </div>
              <div className="bg-stone-800 rounded-lg p-4">
                <h4 className="font-semibold text-orange-300 mb-2">Inclusive</h4>
                <p className="text-sm text-stone-300">Alcohol-free options for all</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-4 text-center">
              <h4 className="font-bold text-lg mb-1">Open Daily</h4>
              <p className="text-sm opacity-90">11am - 11pm</p>
              <p className="text-xs opacity-75 mt-1">Kitchen closes 10:30pm</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-stone-400 text-sm mb-4 md:mb-0">
              © 2025 The Bonfire Halifax. A community-focused pub experience.
            </p>
            <div className="flex space-x-6 text-sm text-stone-400">
              <span>Dine In • Take Out • Catering</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Proudly Halifax Local</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;