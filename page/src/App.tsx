import React from 'react';
import { LanguageProvider } from './LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import EstimateBanner from './components/EstimateBanner';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <EstimateBanner />
      <Footer />
    </LanguageProvider>
  );
};

export default App;
