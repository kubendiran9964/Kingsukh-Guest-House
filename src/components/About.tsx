import React from 'react';
import { Award, Users, Clock, MapPin, Star, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="w-8 h-8" />, number: '1000+', label: 'Happy Guests' },
    { icon: <Star className="w-8 h-8" />, number: '4.8', label: 'Average Rating' },
    { icon: <Clock className="w-8 h-8" />, number: '5+', label: 'Years Experience' },
    { icon: <Award className="w-8 h-8" />, number: '24/7', label: 'Service Available' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About <span className="text-amber-600">Kingsukh Guest House</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Welcome to Kingsukh Guest House, where comfort meets hospitality. Located in the heart of the city, 
              we have been providing exceptional accommodation services for over 5 years, creating memorable 
              experiences for travelers from around the world.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our commitment to excellence is reflected in every aspect of our service - from our well-appointed 
              rooms and modern amenities to our dedicated staff who go above and beyond to ensure your stay is 
              comfortable and enjoyable.
            </p>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center space-x-2 text-amber-600">
                <Heart className="w-6 h-6 fill-current" />
                <span className="font-semibold">Hospitality First</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-600">
                <MapPin className="w-6 h-6" />
                <span className="font-semibold">Prime Location</span>
              </div>
            </div>

            <button
              onClick={() => window.open('https://api.whatsapp.com/send?phone=919007062180&text=Hi, I would like to know more about Kingsukh Guest House', '_blank')}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25"
            >
              Learn More About Us
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg"
                alt="About Kingsukh Guest House"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Excellence Award</p>
                  <p className="text-sm text-gray-600">Best Guest House 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-amber-600 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            To provide exceptional hospitality services that exceed our guests' expectations, creating a home away from home 
            experience through personalized service, comfortable accommodations, and genuine care for every visitor who walks 
            through our doors.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;