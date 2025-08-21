import React, { useRef, useEffect } from 'react';
import { Phone, Mail, Menu } from 'lucide-react';

const Hero = () => {
  const flameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flame = flameRef.current;
    if (!flame) return;

    const animateFlame = () => {
      flame.style.transform = `scale(${1 + Math.sin(Date.now() * 0.003) * 0.1}) rotate(${Math.sin(Date.now() * 0.002) * 2}deg)`;
    };

    const interval = setInterval(animateFlame, 50);
    return () => clearInterval(interval);
  }, []);

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.pexels.com/photos/761854/pexels-photo-761854.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-20 animate-bounce"
            style={{
              left: `${10 + (i * 7)}%`,
              top: `${20 + Math.sin(i) * 30}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${3 + i * 0.1}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Animated Logo */}
        <div ref={flameRef} className="mx-auto mb-8 w-20 h-20 text-orange-500">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-lg">
            <path d="M12 2c-1.5 0-2.5 1.5-3.5 3-1 1.5-2 3.5-2 5.5 0 3.5 2.5 6.5 6 6.5s6-3 6-6.5c0-2-1-4-2-5.5-1-1.5-2-3-3.5-3z"/>
            <path d="M12 18c-2 0-3.5-1.5-3.5-3.5 0-1 0.5-2 1-2.5 0.5-0.5 1-1 1.5-1s1 0.5 1.5 1c0.5 0.5 1 1.5 1 2.5 0 2-1.5 3.5-3.5 3.5z" fill="currentColor" fillOpacity="0.7"/>
          </svg>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          <span className="block animate-fadeInUp">THE BONFIRE</span>
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal mt-2 text-orange-300 animate-fadeInUp animation-delay-300">
            A Tip-Free, Profit-Sharing Local Pub
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-stone-200 mb-8 max-w-2xl mx-auto animate-fadeInUp animation-delay-600">
          Comfort Food. Alcohol-Free Vibes. Community-Focused.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp animation-delay-900">
          <button
            onClick={scrollToMenu}
            className="group bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
          >
            <Menu className="w-5 h-5" />
            <span>View Menu</span>
          </button>
          
          <a
            href="mailto:bonfirehalifax@gmail.com?subject=Reservation Request"
            className="group bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
          >
            <Mail className="w-5 h-5" />
            <span>Reserve by Email</span>
          </a>
          
          <a
            href="tel:902-474-3076"
            className="group bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
          >
            <Phone className="w-5 h-5" />
            <span>Call Us</span>
          </a>
        </div>

        {/* Location & Hours */}
        <div className="mt-12 text-stone-300 animate-fadeInUp animation-delay-1200">
          <p className="text-lg font-medium">2394 Robie St, Halifax • Open 11–11 Every Day!</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;