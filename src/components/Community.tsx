import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah M.",
    text: "The tip-free model is brilliant! You can tell the staff genuinely enjoys working here. The food is incredible too.",
    rating: 5,
    location: "Halifax Local"
  },
  {
    name: "Mike D.",
    text: "Finally, a place where I can enjoy great food without alcohol pressure. The mocktails are amazing!",
    rating: 5,
    location: "South End"
  },
  {
    name: "Jennifer L.",
    text: "As someone with dietary restrictions, I love how accommodating they are. The gluten-free options are fantastic.",
    rating: 5,
    location: "North End"
  },
  {
    name: "Alex R.",
    text: "The profit-sharing model creates such a positive atmosphere. You can feel the difference in service quality.",
    rating: 5,
    location: "Downtown"
  },
  {
    name: "Emma K.",
    text: "Best comfort food in Halifax! The mac and cheese is a religious experience. Love the community vibe.",
    rating: 5,
    location: "Dartmouth"
  },
  {
    name: "Chris B.",
    text: "Great place for a first date - no pressure, great conversation, and the staff makes you feel welcome.",
    rating: 5,
    location: "Spring Garden"
  }
];

const TestimonialCard = ({ testimonial, index }: any) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform ${
      isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
    } hover:scale-105`}>
      <div className="flex items-center mb-4">
        <div className="flex space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>
        <span className="ml-2 text-sm text-stone-500">{testimonial.location}</span>
      </div>
      
      <div className="relative">
        <Quote className="absolute -top-2 -left-2 w-8 h-8 text-orange-200" />
        <p className="text-stone-700 leading-relaxed mb-4 pl-6">
          "{testimonial.text}"
        </p>
      </div>
      
      <div className="border-t pt-4">
        <p className="font-semibold text-stone-800">— {testimonial.name}</p>
      </div>
    </div>
  );
};

const Community = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('community');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="community" className="py-20 bg-gradient-to-br from-orange-50 to-red-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D97706' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm20 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            Community Love
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Here's what our Halifax neighbors are saying about their Bonfire experience
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className={`max-w-4xl mx-auto mb-16 transition-all duration-1000 delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-white rounded-2xl p-8 shadow-2xl border-l-4 border-orange-500">
            <div className="flex items-center mb-6">
              <div className="flex space-x-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="ml-4 text-orange-600 font-semibold">{testimonials[currentIndex].location}</span>
            </div>
            
            <blockquote className="text-2xl text-stone-700 leading-relaxed mb-6 italic">
              "{testimonials[currentIndex].text}"
            </blockquote>
            
            <cite className="text-xl font-semibold text-stone-800">
              — {testimonials[currentIndex].name}
            </cite>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Community Stats */}
        <div className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl font-bold text-orange-600 mb-2">100+</div>
            <div className="text-stone-600">Happy Neighbors</div>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl font-bold text-orange-600 mb-2">$20</div>
            <div className="text-stone-600">Starting Wage</div>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl font-bold text-orange-600 mb-2">50%</div>
            <div className="text-stone-600">Profit Sharing</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;