import React from 'react';
import { Wifi, Car, Coffee, Utensils, Shield, Clock, Wind, Tv, Phone, MapPin } from 'lucide-react';

const Amenities = () => {
  const amenities = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'Free High-Speed WiFi',
      description: 'Stay connected with complimentary high-speed internet throughout the property'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Free Parking',
      description: 'Secure parking space available for all guests at no additional cost'
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Complimentary Breakfast',
      description: 'Start your day with our delicious continental breakfast included in your stay'
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: 'In-House Restaurant',
      description: 'Enjoy authentic local and international cuisine at our on-site restaurant'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: '24/7 Security',
      description: 'Round-the-clock security ensures your safety and peace of mind'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Front Desk',
      description: 'Our friendly staff is available 24/7 to assist with your needs'
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: 'Air Conditioning',
      description: 'All rooms equipped with modern AC systems for your comfort'
    },
    {
      icon: <Tv className="w-8 h-8" />,
      title: 'Cable TV',
      description: 'Entertainment at your fingertips with cable TV in every room'
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Room Service',
      description: 'Convenient room service available for your dining and comfort needs'
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Prime Location',
      description: 'Strategically located with easy access to major attractions and transport'
    }
  ];

  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our <span className="text-amber-600">Amenities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience comfort and convenience with our comprehensive range of amenities designed for your perfect stay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="group p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-amber-200"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-amber-600 mb-4 group-hover:text-amber-700 transition-colors duration-200 group-hover:scale-110 transform">
                {amenity.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-amber-700 transition-colors duration-200">
                {amenity.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Need More Information About Our Amenities?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is ready to answer any questions about our facilities and services
            </p>
            <button
              onClick={() => window.open('https://api.whatsapp.com/send?phone=919007062180&text=Hi, I would like to know more about the amenities at Kingsukh Guest House', '_blank')}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25"
            >
              Contact Us via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;