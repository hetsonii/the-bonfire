import React, { useState, useRef, useEffect } from 'react';
import { DollarSign, Heart, Coffee } from 'lucide-react';

const AboutCard = ({ icon: Icon, title, description, delay }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform p-8 cursor-pointer ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${isHovered ? 'scale-105' : 'scale-100'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center mb-6 transition-transform duration-300 ${
        isHovered ? 'rotate-12' : 'rotate-0'
      }`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-stone-800 mb-4">{title}</h3>
      <p className="text-stone-600 leading-relaxed">{description}</p>
      
      {/* Decorative bottom border */}
      <div className={`mt-6 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-full transition-all duration-500 ${
        isHovered ? 'w-full' : 'w-1/3'
      }`} />
    </div>
  );
};

const About = () => {
  return (
    <section className="py-20 bg-stone-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 30c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12zm-24 0c0-6.627-5.373-12-12-12S-12 23.373-12 30s5.373 12 12 12 12-5.373 12-12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            What Makes Us Special
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            We're not just another pub. We're a community-driven space where fairness, comfort, and inclusivity come together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <AboutCard
            icon={DollarSign}
            title="Why We Don't Take Tips"
            description="We don't think that our guests should have to subsidize the wages of our employees. All of our employees start at $20 an hour and share in 50% of the companies profits, with further profit sharing incentives for managers. We believe that collaboration is a better foundation for a restaurant experience."
            delay={0}
          />
          
          <AboutCard
            icon={Heart}
            title="Comfort Food, Elevated"
            description="Comfort has been a guiding light in everything that we do here at The Bonfire. We want the food to be AMAZING but also familiar. We have also prioritized designing our menu to accommodate dietary restrictions as possible. With lots of Gluten-free, plant-based, and allergy friendly options."
            delay={200}
          />
          
          <AboutCard
            icon={Coffee}
            title="Alcohol-Free, Always Fun"
            description="Your lifestyle choices shouldn't limit your ability to make new friends. All of our mixed drinks ALWAYS come alcohol-free, with spirit pairing options for those who want them. We believe in creating an inclusive space where everyone can enjoy great drinks and good times together."
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

export default About;