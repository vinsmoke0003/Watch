import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const WATCH_MODELS = [
  { id: '001', name: 'OBSIDIAN PRIME', spec: 'Carbon Fiber Case', price: '$22,500' },
  { id: '002', name: 'IONIZED COBALT', spec: 'Titanium Grade 5', price: '$24,500' },
  { id: '003', name: 'ELECTRIC CYAN', spec: 'Lumed Sapphire', price: '$26,000' },
  { id: '004', name: 'VINSMOKE GOLD', spec: '18k Rose Gold', price: '$35,000' },
  { id: '005', name: 'STEALTH MATTE', spec: 'Ceramic Bezel', price: '$21,000' },
];

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const trackWidth = scrollTrackRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;

      gsap.to(scrollTrackRef.current, {
        x: () => -(trackWidth - windowWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${trackWidth}`,
          invalidateOnRefresh: true,
        }
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-stealth-black overflow-hidden flex items-center">
      
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_var(--color-ionized-cobalt)_0%,_transparent_40%)] opacity-20 pointer-events-none"></div>

      <div className="absolute top-20 left-10 md:left-20 z-10 w-full">
         <h2 className="text-white/50 font-monument uppercase text-sm md:text-xl tracking-[0.5em]">The Collection</h2>
      </div>

      {/* Scroll Track */}
      <div ref={scrollTrackRef} className="flex h-[60vh] pl-10 md:pl-20 mt-20 pr-[50vw] gap-12 w-max items-center">
         
         {WATCH_MODELS.map((watch, index) => (
           <div key={watch.id} className="group relative w-72 md:w-96 h-full border border-white/5 bg-[#0a0a0d] hover:bg-[#111] transition-all duration-500 rounded-3xl flex flex-col justify-between p-8 overflow-hidden cursor-pointer hover:border-vinsmoke-gold/30 hover:-translate-y-4 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.15)] focus:outline-none focus:ring-1 focus:ring-vinsmoke-gold/50" tabIndex={0}>
              
              {/* Card Glint */}
              <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg] group-hover:left-[200%] transition-all duration-1000"></div>
              
              <div className="flex justify-between items-start opacity-70 group-hover:opacity-100 transition-opacity">
                <span className="font-monument text-electric-cyan text-sm">{watch.id}</span>
                <span className="font-jetbrains text-white/30 text-xs tracking-widest uppercase">Spec // {index + 1}</span>
              </div>

              <div className="flex-1 flex items-center justify-center p-6 relative">
                 <div className="w-full h-full rounded-full border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:border-vinsmoke-gold/10 transition-colors">
                    {/* Abstract watch placeholder */}
                    <div className="absolute w-[180%] h-[1px] bg-white/5 rotate-45 group-hover:rotate-90 transition-transform duration-1000"></div>
                    <div className="w-2/3 h-2/3 rounded-full border-[2px] border-stealth-black bg-gradient-to-tr from-stealth-black to-ionized-cobalt shadow-2xl relative">
                       <div className="absolute top-1/2 left-1/2 w-32 h-[1px] bg-electric-cyan/80 -translate-y-1/2 -translate-x-1/2 group-hover:rotate-180 transition-transform duration-[2s]"></div>
                       <div className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-vinsmoke-gold -translate-x-1/2 -translate-y-1/2"></div>
                    </div>
                 </div>
              </div>

              <div>
                <h3 className="text-white font-monument uppercase text-2xl mb-1 tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">{watch.name}</h3>
                <p className="text-white/50 font-jetbrains text-xs tracking-widest uppercase mb-6 truncate">{watch.spec}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4 group-hover:border-vinsmoke-gold/30 transition-colors">
                  <span className="text-white font-jetbrains text-lg font-bold tracking-tighter">{watch.price}</span>
                  <span className="text-vinsmoke-gold text-sm font-bold opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all font-jetbrains uppercase">View</span>
                </div>
              </div>

           </div>
         ))}

         <div className="w-[30vw]"></div> {/* Empty space at the end to allow scrolling past the last item safely */}

      </div>

    </section>
  );
}
