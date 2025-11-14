import React from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const year = new Date().getFullYear();

  return (
    <div className="App">
      <Hero />
      <About />
      <Testimonials />
      <Contact />
      <ScrollToTop />
      <footer className="footer">
        <p>&copy; {year} Professional Forex & Crypto Trader. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;