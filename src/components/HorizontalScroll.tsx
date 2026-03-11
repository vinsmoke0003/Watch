import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const WATCH_MODELS = [
  { id: '001', name: 'OBSIDIAN PRIME', spec: 'Carbon Fiber Case', price: '$22,500', img: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800' },
  { id: '002', name: 'IONIZED COBALT', spec: 'Titanium Grade 5', price: '$24,500', img: 'https://images.unsplash.com/photo-1587836140509-328b99bd6fc0?auto=format&fit=crop&q=80&w=800' },
  { id: '003', name: 'ELECTRIC CYAN', spec: 'Lumed Sapphire', price: '$26,000', img: 'https://images.unsplash.com/photo-1542496658-e32a2ee59ff3?auto=format&fit=crop&q=80&w=800' },
  { id: '004', name: 'VINSMOKE GOLD', spec: '18k Rose Gold', price: '$35,000', img: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800' },
  { id: '005', name: 'STEALTH MATTE', spec: 'Ceramic Bezel', price: '$21,000', img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800' },
  { id: '006', name: 'NEON CHRONO', spec: 'Fused Quartz', price: '$19,500', img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800' },
];

export default function HorizontalScroll() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Continuous automatic marquee
    const ctx = gsap.context(() => {
      const track = scrollTrackRef.current;
      if (!track) return;
      
      // Calculate width to slide (half of the duplicated track)
      const totalWidth = track.scrollWidth / 2;
      
      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        duration: 25, // Adjust this to change scrolling speed
        repeat: -1, // Infinite loop
      });
      
    }, scrollTrackRef);
    return () => ctx.revert();
  }, []);

  // Double the array to create a seamless loop
  const duplicatedModels = [...WATCH_MODELS, ...WATCH_MODELS];

  return (
    <section className="relative w-full bg-stealth-black overflow-hidden py-32 border-t border-white/5">
      
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_var(--color-ionized-cobalt)_0%,_transparent_40%)] opacity-20 pointer-events-none"></div>

      <div className="absolute top-10 left-10 md:left-20 z-10 w-full mb-10">
         <h2 className="text-white/50 font-monument uppercase text-sm md:text-xl tracking-[0.5em]">The Collection</h2>
      </div>

      {/* Marquee Track Container */}
      <div className="flex overflow-hidden mt-16 group">
        <div ref={scrollTrackRef} className="flex gap-16 w-max pl-16 pt-10 pb-10 items-center">
          
          {duplicatedModels.map((watch, index) => (
            <div key={`${watch.id}-${index}`} className="relative w-96 h-[600px] border border-white/5 bg-[#0a0a0d] hover:bg-[#111] transition-all duration-500 rounded-3xl flex flex-col justify-between p-8 overflow-hidden cursor-pointer hover:border-vinsmoke-gold/30 hover:-translate-y-4 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.15)] focus:outline-none flex-shrink-0">
                
                {/* Card Glint */}
                <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg] hover:left-[200%] transition-all duration-1000 z-20 pointer-events-none"></div>
                
                <div className="flex justify-between items-start opacity-70 hover:opacity-100 transition-opacity z-10 relative">
                  <span className="font-monument text-electric-cyan text-sm">{watch.id}</span>
                  <span className="font-jetbrains text-white/30 text-xs tracking-widest uppercase">Spec // {(index % WATCH_MODELS.length) + 1}</span>
                </div>

                {/* Watch Image Image instead of placeholder */}
                <div className="flex-1 flex items-center justify-center p-6 relative z-10 my-4 h-full">
                  <img src={watch.img} alt={watch.name} className="w-full h-full object-cover rounded-full border border-white/10 hover:border-vinsmoke-gold/40 transition-colors shadow-2xl grayscale hover:grayscale-0 duration-700 hover:scale-105" />
                </div>

                <div className="z-10 relative">
                  <h3 className="text-white font-monument uppercase text-2xl mb-1 tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">{watch.name}</h3>
                  <p className="text-white/50 font-jetbrains text-xs tracking-widest uppercase mb-6 truncate">{watch.spec}</p>
                  <div className="flex justify-between items-center border-t border-white/10 pt-4 hover:border-vinsmoke-gold/30 transition-colors">
                    <span className="text-white font-jetbrains text-lg font-bold tracking-tighter">{watch.price}</span>
                    <span className="text-vinsmoke-gold text-sm font-bold opacity-0 hover:opacity-100 translate-x-4 hover:translate-x-0 transition-all font-jetbrains uppercase">View</span>
                  </div>
                </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
