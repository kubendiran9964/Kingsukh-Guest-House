import React, { Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import FloatingContact from './components/FloatingContact';

// Code-split below-the-fold sections for faster initial load
const Gallery = lazy(() => import('./components/Gallery'));
const About = lazy(() => import('./components/About'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Rooms />
      <Amenities />
      <Suspense fallback={<div className="py-20 text-center text-gray-500">Loading content...</div>}>
        <Gallery />
        <About />
        <Testimonials />
        <Contact />
      </Suspense>
      <Footer />
      <ChatAssistant />
      <FloatingContact />
    </div>
  );
}

export default App;
