import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Crown, Home } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleBookNow = () => {
    const message = encodeURIComponent('Hi! I found your luxury guest house online and would like to book a room. Could you please help me with availability and pricing?');
    window.open(`https://api.whatsapp.com/send?phone=919007062180&text=${message}`, '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl shadow-luxury border-b border-amber-400/20' 
        : 'bg-slate-900/90 backdrop-blur-md shadow-luxury'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Professional Logo */}
          <div className="flex items-center space-x-4 group cursor-pointer">
            <div className="relative">
              {/* Modern logo with luxury theme */}
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-luxury transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-2 border border-amber-300/30">
                <div className="relative">
                  <Crown className="w-8 h-8 text-white drop-shadow-lg" strokeWidth={2} />
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-sm"></div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-400/30 to-yellow-500/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            <div className="group-hover:translate-x-2 transition-all duration-500">
              <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm">Kingsukh</h1>
              <p className="text-xs text-amber-400 font-semibold uppercase tracking-widest opacity-90">Luxury Guest House</p>
            </div>
          </div>

          {/* Modern Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-gray-300 hover:text-amber-400 transition-all duration-500 font-medium text-base tracking-wide group py-3 px-2"
              >
                <span className="relative z-10">{item.name}</span>
                {/* Modern underline effect */}
                <div className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500 group-hover:w-full rounded-full"></div>
                {/* Subtle glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-yellow-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm"></div>
              </a>
            ))}
          </nav>

          {/* Luxury Contact Info & Reserve Button */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-3 bg-slate-800/50 backdrop-blur-md px-5 py-3 rounded-full border border-amber-400/30 shadow-lg">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-md">
                <Phone className="w-5 h-5 text-slate-900" strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Call Us</p>
                <span className="text-sm font-bold text-white">+91 9007062180</span>
              </div>
            </div>
            
            {/* Premium Reserve Button */}
            <button
              onClick={handleBookNow}
              className="group relative bg-gradient-to-r from-amber-500 to-orange-600 text-white px-10 py-4 rounded-full hover:from-amber-600 hover:to-orange-700 transition-all duration-500 transform hover:scale-105 font-bold text-lg shadow-2xl hover:shadow-amber-500/40 overflow-hidden border border-amber-400/50"
            >
              <span className="relative z-10 flex items-center space-x-3">
                <span>Reserve Now</span>
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
                  <Crown className="w-4 h-4" />
                </div>
              </span>
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out"></div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/30 to-orange-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>

          {/* Elegant Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 transform hover:scale-105 border border-amber-400/30 backdrop-blur-md"
          >
            <div className="relative w-6 h-6">
              <span className={`absolute block h-0.5 w-6 bg-amber-400 transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'}`}></span>
              <span className={`absolute block h-0.5 w-6 bg-amber-400 transform transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'translate-y-1.5'}`}></span>
              <span className={`absolute block h-0.5 w-6 bg-amber-400 transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 translate-y-1.5' : 'translate-y-3'}`}></span>
            </div>
          </button>
        </div>

        {/* Luxury Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-4 right-4 bg-slate-900/95 backdrop-blur-xl shadow-luxury rounded-3xl border border-amber-400/30 animate-scale-in">
            <nav className="flex flex-col py-8">
              {navItems.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group mx-6 px-6 py-5 text-gray-300 hover:text-amber-400 hover:bg-gradient-to-r hover:from-slate-800/50 hover:to-amber-900/20 transition-all duration-500 rounded-2xl font-medium text-lg relative backdrop-blur-sm"
                  onClick={() => setIsMenuOpen(false)}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.name}</span>
                    <div className="w-0 group-hover:w-8 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500 rounded-full"></div>
                  </div>
                </a>
              ))}
              <div className="px-6 mt-6 pt-6 border-t border-amber-400/20">
                <div className="space-y-5">
                  <div className="flex items-center justify-center space-x-3 text-base text-amber-400 bg-slate-800/50 rounded-2xl py-4 backdrop-blur-sm border border-amber-400/20">
                    <Phone className="w-5 h-5" />
                    <span className="font-semibold">+91 9007062180</span>
                  </div>
                  <button
                    onClick={() => {
                      handleBookNow();
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-5 rounded-2xl hover:from-amber-600 hover:to-orange-700 transition-all duration-500 font-bold text-lg shadow-xl transform hover:scale-105 border border-amber-400/50"
                  >
                    Reserve Your Suite
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;