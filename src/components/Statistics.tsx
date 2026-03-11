import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Statistics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
       const tl = gsap.timeline({
         scrollTrigger: {
           trigger: containerRef.current,
           start: "top center",
           end: "bottom center",
           scrub: true,
         }
       });

       tl.fromTo(text1Ref.current, { x: -200, opacity: 0 }, { x: 0, opacity: 1 })
         .fromTo(text2Ref.current, { x: 200, opacity: 0 }, { x: 0, opacity: 1 }, "-=0.2")
         .fromTo(text3Ref.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.2");
         
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-stealth-black py-40 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-stealth-black opacity-50 z-0"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col gap-32 pointer-events-none">
        
        <div ref={text1Ref} className="flex flex-col md:flex-row items-baseline gap-8">
           <h2 className="text-7xl md:text-[10rem] font-monument text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 leading-none">
             12,450
           </h2>
           <p className="font-jetbrains text-electric-cyan text-xl tracking-widest uppercase">Watches Created This Year</p>
        </div>

        <div ref={text2Ref} className="flex flex-col md:flex-row-reverse items-baseline gap-8 justify-start">
           <h2 className="text-7xl md:text-[10rem] font-monument text-transparent bg-clip-text bg-gradient-to-l from-white to-white/40 leading-none">
             $1.2B
           </h2>
           <p className="font-jetbrains text-vinsmoke-gold text-xl tracking-widest uppercase text-right">Total Global Target</p>
        </div>

        <div ref={text3Ref} className="flex flex-col items-center gap-8 justify-start mt-20">
           <h2 className="text-8xl md:text-[12rem] font-monument text-white leading-none tracking-tighter drop-shadow-[0_0_40px_rgba(0,242,255,0.3)]">
             142
           </h2>
           <p className="font-jetbrains text-white/50 text-2xl tracking-[0.5em] uppercase text-center border-t border-white/10 pt-4 w-full max-w-lg">Active Branches Worldwide</p>
        </div>

      </div>
    </section>
  );
}
