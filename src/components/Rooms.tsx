import React from 'react';
import { Users, Wifi, Car, Coffee, Tv, Wind, Star, Crown, Sparkles, ArrowRight } from 'lucide-react';

const Rooms = () => {
const rooms = [
    {
      id: 1,
      name: 'Deluxe Room',
      image: '/img/room1.jpg',  // Fixed property name and added /img/ prefix
      price: '₹2,500',
      capacity: '2 Adults',
      features: ['Free WiFi', 'AC', 'TV', 'Breakfast'],
      rating: 4.8,
      description: 'Spacious and comfortable room with modern amenities and city view.'
    },
    {
      id: 2,
      name: 'Premium Suite',
      image: '/img/small.jpg',  // Fixed property name and added /img/ prefix
      price: '₹3,500',
      capacity: '3 Adults',
      features: ['Free WiFi', 'AC', 'TV', 'Breakfast', 'Balcony'],
      rating: 4.9,
      description: 'Luxurious suite with separate living area and premium furnishings.'
    },
    {
      id: 3,
      name: 'Family Room',
      image: '/img/large.jpg',  // Fixed property name and added /img/ prefix
      price: '₹4,000',
      capacity: '4 Adults',
      features: ['Free WiFi', 'AC', 'TV', 'Breakfast', 'Extra Space'],
      rating: 4.7,
      description: 'Perfect for families with extra space and comfortable bedding.'
    }
];

  const handleBookRoom = (roomName: string) => {
    const message = `Hi, I would like to book the ${roomName} at Kingsukh Guest House. Please provide availability and booking details.`;
    window.open(`https://api.whatsapp.com/send?phone=919007062180&text=${encodeURIComponent(message)}`, '_blank');
  };

  const getFeatureIcon = (feature: string) => {
    switch (feature) {
      case 'Free WiFi': return <Wifi className="w-4 h-4" />;
      case 'AC': return <Wind className="w-4 h-4" />;
      case 'TV': return <Tv className="w-4 h-4" />;
      case 'Breakfast': return <Coffee className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  return (
    <section id="rooms" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Google-style Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
            <Crown className="w-6 h-6 text-green-600" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Rooms
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully designed accommodations, each offering modern comfort and excellent amenities.
          </p>
        </div>

        {/* Professional Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {rooms.map((room, index) => {
            const isPopular = room.id === 2;
            return (
              <div
                key={room.id}
                className={`group relative bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-xl smooth-transition animate-fade-in-up ${
                  isPopular ? 'ring-2 ring-blue-500 ring-opacity-30' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute top-3 left-3 z-20 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Popular
                  </div>
                )}

                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm">
                    <p className="text-lg font-bold text-gray-900">{room.price}</p>
                    <p className="text-xs text-gray-600">per night</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Room Header */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {room.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-700">{room.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3">{room.description}</p>
                    
                    <div className="flex items-center text-gray-500 text-sm">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{room.capacity}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center space-x-1 bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs"
                        >
                          {getFeatureIcon(feature)}
                          <span>{feature}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleBookRoom(room.name)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Simple CTA Section */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Need help choosing a room?
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Our team is here to help you find the perfect accommodation for your stay.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              onClick={() => window.open('https://api.whatsapp.com/send?phone=919007062180&text=Hi, I need help choosing the right room for my stay at Kingsukh Guest House', '_blank')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
            >
              Chat on WhatsApp
            </button>
            
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rooms;