import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import Pricing from './components/Pricing';
import HorizontalScroll from './components/HorizontalScroll';
import Core from './components/Core';
import Footer from './components/Footer';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="bg-stealth-black min-h-screen text-white overflow-hidden font-jetbrains relative">
      <Hero />
      <Statistics />
      <Pricing />
      <HorizontalScroll />
      <Core />
      <Footer />
    </div>
  );
}

export default App;
