import React, { useEffect, useState } from 'react';
import { MapPin, Clock, Building2, MessageCircle } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleBookNow = () => {
    const message = encodeURIComponent(
      'Hi! I would like to book a room at Kingsukh Guest House. Could you please help me with availability and pricing?'
    );
    window.open(
      `https://api.whatsapp.com/send?phone=919007062180&text=${message}`,
      '_blank'
    );
  };

  const handleViewRooms = () => {
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Guest House Background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        {/* Main Title */}
        <div
          className={`${
            isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          } mb-6 transition-all duration-1000`}
          style={{ animationDelay: '300ms' }}
        >
          <h1 className="font-display leading-tight">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white mb-4">
              Kingsukh
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-amber-400">
              Guest House
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <div
          className={`${
            isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          } mb-12 transition-all duration-1000`}
          style={{ animationDelay: '600ms' }}
        >
          <p className="text-2xl md:text-3xl font-normal text-amber-400 mb-6">
            Where luxury meets comfort.
          </p>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-3xl mx-auto">
            Experience unparalleled hospitality in our premium accommodations
            <br className="hidden md:block" />
            designed for discerning travelers seeking the perfect blend
            <br className="hidden md:block" />
            of elegance and warmth.
          </p>
        </div>

        {/* Feature Icons */}
        <div
          className={`${
            isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          } mb-12 transition-all duration-1000`}
          style={{ animationDelay: '900ms' }}
        >
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 mb-3 text-amber-400">
                <MapPin className="w-full h-full" />
              </div>
              <span className="text-white text-sm md:text-base font-medium">
                Prime Location
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 mb-3 text-amber-400">
                <Building2 className="w-full h-full" />
              </div>
              <span className="text-white text-sm md:text-base font-medium">
                Modern Amenities
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 mb-3 text-amber-400">
                <Clock className="w-full h-full" />
              </div>
              <span className="text-white text-sm md:text-base font-medium">
                24/7 Service
              </span>
            </div>
          </div>
        </div>

        {/* Reserve Button */}
        <div
          className={`${
            isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          } transition-all duration-1000`}
          style={{ animationDelay: '1200ms' }}
        >
          <button
            onClick={handleBookNow}
            className="group relative bg-gradient-to-r from-amber-500 to-amber-600 text-white px-16 py-5 rounded-full text-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-amber-500/30 border border-amber-400/30"
          >
            <span className="relative z-10 flex items-center space-x-3">
              <MessageCircle className="w-6 h-6" />
              <span>Reserve Suite</span>
            </span>
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
