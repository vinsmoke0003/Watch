import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Deconstruction from './components/Deconstruction';
import Core from './components/Core';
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
      <Deconstruction />
      <Core />
    </div>
  );
}

export default App;
