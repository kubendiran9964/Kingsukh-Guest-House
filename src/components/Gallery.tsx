import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, ZoomIn, Camera, Sparkles } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

const images = [
    {
      src: '/img/flower.jpg',
      alt: 'Hotel Trees',
      category: 'Exterior'
    },
    {
      src: '/img/room1.jpg',
      alt: 'Deluxe Room',
      category: 'Rooms'
    },
    {
      src: '/img/small.jpg',
      alt: 'Premium Suite',
      category: 'Rooms'
    },
    {
      src: '/img/large.jpg',
      alt: 'Family Room',
      category: 'Rooms'
    },
    {
      src: '/img/baranti.webp',
      alt: 'Mountain View Restaurant', 
      category: 'Peace'
    },
    {
      src: '/img/service.jpg',
      alt: 'Lobby',
      category: 'Common Areas'
    },
    {
      src: '/img/recep.jpg',
      alt: 'Reception',
      category: 'Common Areas'
    },
    {
      src: '/img/ayodhya.webp',
      alt: 'Mountain View Restaurant', 
      category: 'Peace'
    }
  ];
  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
    }
  };

  const categoryColors = {
    'Exterior': 'from-green-500 to-emerald-600',
    'Rooms': 'from-blue-500 to-indigo-600', 
    'Peace': 'from-purple-500 to-violet-600',
    'Common Areas': 'from-amber-500 to-orange-600'
  };

  return (
    <section id="gallery" className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Google-style Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
            <Camera className="w-6 h-6 text-blue-600" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our beautiful spaces and amenities through these carefully curated images.
          </p>
        </div>

        {/* Professional Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {images.map((image, index) => {
            return (
              <div
                key={index}
                className="group relative aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl smooth-transition cursor-pointer border border-gray-200 hover:border-blue-200 animate-fade-in-up"
                onClick={() => openLightbox(index)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Image */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Minimal Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                  {image.category}
                </div>
                
                {/* Zoom Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="w-4 h-4 text-gray-700" />
                </div>
                
                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white font-medium text-sm">{image.alt}</h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur-sm text-white p-4 rounded-lg">
                <h3 className="text-lg font-semibold">{images[selectedImage].alt}</h3>
                <p className="text-amber-300">{images[selectedImage].category}</p>
                <p className="text-sm mt-1">{selectedImage + 1} of {images.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* Simple CTA Section */}
        <div className="text-center bg-blue-50 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Want to see more?
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Contact us for a virtual tour or more photos of our facilities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              onClick={() => window.open('https://api.whatsapp.com/send?phone=919007062180&text=Hi, I would like to see more photos and virtual tours of Kingsukh Guest House', '_blank')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
            >
              Request Virtual Tour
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

export default Gallery;