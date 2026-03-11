import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Deconstruction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const part1Ref = useRef<HTMLDivElement>(null);
  const part2Ref = useRef<HTMLDivElement>(null);
  const part3Ref = useRef<HTMLDivElement>(null);
  
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1.5,
        }
      });

      tl.to(part1Ref.current, { x: -300, y: -200, rotation: -45, ease: "none" }, 0)
        .to(text1Ref.current, { opacity: 1, x: -20, ease: "power1.inOut" }, 0.2)
        .to(part2Ref.current, { x: 300, y: -100, rotation: 60, ease: "none" }, 0)
        .to(text2Ref.current, { opacity: 1, x: 20, ease: "power1.inOut" }, 0.2)
        .to(part3Ref.current, { y: 250, rotation: -30, ease: "none" }, 0)
        .to(text3Ref.current, { opacity: 1, y: 30, ease: "power1.inOut" }, 0.2)
        .fromTo(coreRef.current, { scale: 0.8 }, { scale: 1.2, ease: "none" }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[150vh] w-full bg-stealth-black flex items-center justify-center overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ionized-cobalt/20 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Center Core */}
      <div ref={coreRef} className="absolute z-10 w-48 h-48 rounded-full border border-vinsmoke-gold shadow-[0_0_80px_rgba(212,175,55,0.2)] bg-stealth-black flex items-center justify-center">
         <div className="w-32 h-32 rounded-full border border-electric-cyan/50 animate-spin"></div>
         <div className="absolute text-electric-cyan font-jetbrains text-xs uppercase tracking-widest font-bold">Mainspring</div>
      </div>

      {/* Part 1 */}
      <div ref={part1Ref} className="absolute z-20 flex items-center gap-4">
        <div className="w-24 h-24 rounded-full border-[2px] border-dashed border-electric-cyan bg-ionized-cobalt/50 backdrop-blur-sm"></div>
        <div ref={text1Ref} className="opacity-0 font-jetbrains text-sm text-white tracking-widest border-l border-electric-cyan pl-4 py-1">
          <span className="text-electric-cyan text-lg font-bold">01.</span> <br/> ION-PLATED GEARS
        </div>
      </div>

      {/* Part 2 */}
      <div ref={part2Ref} className="absolute z-20 flex flex-row-reverse items-center gap-4">
        <div className="w-32 h-32 rounded-full border border-vinsmoke-gold/80 bg-stealth-black/80 flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.1)]">
           <div className="w-20 h-20 border-[3px] border-vinsmoke-gold/40 rounded-full"></div>
        </div>
        <div ref={text2Ref} className="opacity-0 font-jetbrains text-sm text-white tracking-widest border-r border-vinsmoke-gold pr-4 py-1 text-right">
          <span className="text-vinsmoke-gold text-lg font-bold">02.</span> <br/> MAGNETIC ESCAPEMENT
        </div>
      </div>

      {/* Part 3 */}
      <div ref={part3Ref} className="absolute z-20 flex flex-col items-center gap-4 mt-20">
        <div className="w-40 h-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"></div>
        <div ref={text3Ref} className="opacity-0 font-jetbrains text-sm text-white tracking-widest border-t border-white/50 pt-2 text-center">
          <span className="text-white/50 text-lg font-bold">03.</span> <br/> TITANIUM BRIDGES
        </div>
      </div>

    </section>
  );
}
