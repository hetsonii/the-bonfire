import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Copy, ExternalLink } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const copyAddress = async () => {
    await navigator.clipboard.writeText('2394 Robie St, Halifax, NS');
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const openInMaps = () => {
    window.open('https://maps.google.com/?q=2394+Robie+St,+Halifax,+NS', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-stone-800 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500 rounded-full opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-red-500 rounded-full opacity-5 animate-bounce" style={{ animationDuration: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Visit The Bonfire
          </h2>
          <p className="text-xl text-stone-300 max-w-3xl mx-auto">
            Ready to experience comfort food and community vibes? We're here to welcome you.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            {/* Phone */}
            <div className="group">
              <a
                href="tel:902-474-3076"
                className="flex items-center space-x-4 p-6 bg-stone-700 rounded-xl hover:bg-stone-600 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Call Us</h3>
                  <p className="text-stone-300">902-474-3076</p>
                  <p className="text-sm text-stone-400">Tap to call on mobile</p>
                </div>
              </a>
            </div>

            {/* Email */}
            <div className="group">
              <a
                href="mailto:bonfirehalifax@gmail.com?subject=Reservation Request"
                className="flex items-center space-x-4 p-6 bg-stone-700 rounded-xl hover:bg-stone-600 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Email Reservations</h3>
                  <p className="text-stone-300">bonfirehalifax@gmail.com</p>
                  <p className="text-sm text-stone-400">Limited reservations available</p>
                </div>
              </a>
            </div>

            {/* Address */}
            <div className="group">
              <div className="p-6 bg-stone-700 rounded-xl">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">Find Us</h3>
                    <p className="text-stone-300">2394 Robie St, Halifax, NS</p>
                    <p className="text-sm text-stone-400">On The Commons</p>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={copyAddress}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      copiedAddress 
                        ? 'bg-green-600 text-white' 
                        : 'bg-stone-600 hover:bg-stone-500 text-stone-300'
                    }`}
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copiedAddress ? 'Copied!' : 'Copy Address'}</span>
                  </button>
                  
                  <button
                    onClick={openInMaps}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 text-white"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in Maps</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Hours</h3>
                  <p className="text-xl font-bold">Open 11–11 Every Day!</p>
                  <p className="text-sm opacity-90">Kitchen closes at 10:30pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className={`transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <div className="bg-stone-700 rounded-xl p-6 h-full min-h-[500px]">
              <h3 className="text-xl font-semibold mb-4">Location</h3>
              <div className="bg-stone-600 rounded-lg h-full flex items-center justify-center">
                <div className="text-center text-stone-400">
                  <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg mb-2">Interactive Map</p>
                  <p className="text-sm">2394 Robie St, Halifax, NS</p>
                  <button
                    onClick={openInMaps}
                    className="mt-4 bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    View in Google Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-900 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-stone-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Join Our Community?</h3>
            <p className="text-stone-300 mb-6 max-w-2xl mx-auto">
              Experience the difference of tip-free dining, comfort food, and genuine community connection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:902-474-3076"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
              <a
                href="mailto:bonfirehalifax@gmail.com?subject=Reservation Request"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Mail className="w-5 h-5" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;