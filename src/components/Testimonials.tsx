import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      text: 'Exceptional service and comfortable rooms! The staff went above and beyond to make our stay memorable. The location is perfect and the amenities are top-notch.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg'
    },
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: 'Kingsukh Guest House exceeded all our expectations. Clean rooms, friendly staff, and excellent breakfast. Will definitely recommend to friends and family!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      rating: 5,
      text: 'Perfect place for business travelers. Great WiFi, comfortable workspace in the room, and the 24/7 service is really helpful. Highly recommended!',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg'
    },
    {
      name: 'Sneha Gupta',
      location: 'Kolkata',
      rating: 5,
      text: 'Beautiful guest house with amazing hospitality. The rooms are spacious and well-maintained. The restaurant serves delicious food. Great value for money!',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our <span className="text-amber-600">Guests Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied guests about their experience at Kingsukh Guest House
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute -top-4 left-6 bg-amber-500 text-white p-2 rounded-full">
                <Quote className="w-4 h-4" />
              </div>
              
              <div className="pt-4">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Have you stayed with us? We'd love to hear from you!</p>
          <button
            onClick={() => window.open('https://api.whatsapp.com/send?phone=919007062180&text=Hi, I would like to share my feedback about my stay at Kingsukh Guest House', '_blank')}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25"
          >
            Share Your Experience
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;