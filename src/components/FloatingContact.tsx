import React, { useState } from 'react';
import { MessageCircle, Phone, X, Crown } from 'lucide-react';

const FloatingContact = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello! I found your guest house online and would like to inquire about room availability and pricing. Could you please assist me?');
    window.open(`https://api.whatsapp.com/send?phone=919007062180&text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open('tel:+919007062180', '_self');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Menu */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 bg-slate-900/95 backdrop-blur-xl border border-amber-400/30 rounded-3xl p-6 shadow-2xl animate-scale-in min-w-[280px]">
          <div className="space-y-4">
            {/* WhatsApp Button */}
            <button
              onClick={handleWhatsApp}
              className="group flex items-center space-x-4 w-full px-6 py-4 text-left bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-green-500/30 relative overflow-hidden"
            >
              <div className="relative">
                <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full animate-ping"></div>
              </div>
              <div className="flex-1">
                <p className="font-bold text-base">WhatsApp Chat</p>
                <p className="text-sm opacity-90">Instant response • Available 24/7</p>
              </div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out"></div>
            </button>
            
            {/* Call Button */}
            <button
              onClick={handleCall}
              className="group flex items-center space-x-4 w-full px-6 py-4 text-left bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-blue-500/30 relative overflow-hidden"
            >
              <Phone className="w-6 h-6 group-hover:animate-bounce" />
              <div className="flex-1">
                <p className="font-bold text-base">Call Direct</p>
                <p className="text-sm opacity-90">+91 9007062180</p>
              </div>
              {/* Pulse ring */}
              <div className="absolute inset-0 border-2 border-blue-300/30 rounded-2xl animate-pulse"></div>
            </button>
            
            {/* Quick Info */}
            <div className="text-center pt-2 border-t border-amber-400/20">
              <p className="text-amber-300 text-xs font-medium">Professional Support</p>
              <p className="text-gray-300 text-xs">Response within minutes</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`group relative w-18 h-18 rounded-full shadow-2xl transition-all duration-500 transform hover:scale-110 overflow-hidden border-3 ${
          isExpanded 
            ? 'bg-slate-800/90 border-amber-400/60 rotate-45 backdrop-blur-md' 
            : 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-400/60 hover:from-amber-600 hover:to-orange-700'
        }`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {isExpanded ? (
            <X className="w-7 h-7 text-amber-400 transition-all duration-300 drop-shadow-lg" />
          ) : (
            <div className="relative">
              <Crown className="w-8 h-8 text-white group-hover:animate-pulse transition-all duration-300 drop-shadow-lg" />
              {/* Contact indicator */}
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <MessageCircle className="w-2 h-2 text-white" />
              </div>
            </div>
          )}
        </div>
        
        {/* Enhanced glow effect */}
        <div className="absolute -inset-2 bg-gradient-to-r from-amber-400/40 to-orange-500/40 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
        
        {/* Professional ripple effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-amber-300/20 scale-0 group-hover:scale-150 transition-transform duration-1000 opacity-0 group-hover:opacity-100"></div>
        
        {/* Luxury border accent */}
        <div className="absolute inset-0 rounded-full border-2 border-amber-300/20 group-hover:border-amber-300/40 transition-all duration-300"></div>
      </button>
      
      {/* Attention-grabbing pulsing rings */}
      <div className="absolute inset-0 rounded-full border-2 border-amber-400/20 animate-ping" style={{animationDuration: '2s'}}></div>
      <div className="absolute inset-2 rounded-full border border-green-400/30 animate-ping" style={{animationDuration: '3s', animationDelay: '1s'}}></div>
    </div>
  );
};

export default FloatingContact;
