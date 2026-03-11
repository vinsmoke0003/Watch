import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "center center",
            scrub: true,
          }
        }
      );

      gsap.fromTo(priceRef.current,
        { scale: 0.8, opacity: 0 },
        {
           scale: 1,
           opacity: 1,
           scrollTrigger: {
             trigger: priceRef.current,
             start: "top 80%",
             end: "center center",
             scrub: true,
           }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-stealth-black py-40 flex flex-col items-center justify-center border-t border-white/5 overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-br from-stealth-black via-[#0a0a0d] to-ionized-cobalt/10"></div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center">
        <div ref={textRef} className="flex flex-col items-center gap-8 mb-20">
           <h2 className="text-5xl md:text-8xl lg:text-9xl font-monument text-white opacity-90 tracking-tighter uppercase leading-[0.8]">
             BEYOND <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-ionized-cobalt">LIMITS</span>
           </h2>
           <p className="text-white/60 font-jetbrains text-lg md:text-2xl max-w-2xl tracking-widest uppercase">
             Forged in absolute zero. Engineered for the uncharted.
           </p>
        </div>

        <div ref={priceRef} className="flex flex-col items-center border-[1px] border-vinsmoke-gold/20 bg-stealth-black/50 backdrop-blur-xl p-16 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.05)] max-w-xl mx-auto">
           <span className="text-vinsmoke-gold uppercase tracking-[0.5em] text-sm font-bold mb-6">The Antigravity Edition</span>
           <div className="text-6xl md:text-8xl font-jetbrains font-light text-white mb-8 tracking-tighter">
             $24,500
           </div>
           
           <button className="w-full bg-vinsmoke-gold text-stealth-black font-monument uppercase py-5 px-8 text-xl font-bold rounded-none hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
             Reserve Now
           </button>
           
           <p className="mt-6 text-white/40 font-jetbrains text-xs uppercase tracking-widest text-center">
             Limited production run of 500 units worldwide. <br/> Includes titanium presentation vault.
           </p>
        </div>
      </div>
    </section>
  );
}
