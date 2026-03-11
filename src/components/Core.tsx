import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Core() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Zoom into the image
      gsap.fromTo(imageContainerRef.current, 
        { scale: 0.5, opacity: 0.2 },
        { 
          scale: 1, 
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "center center",
            scrub: true,
          }
        }
      );

      // Text reveal
      gsap.fromTo(textRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "center 80%",
            end: "center 40%",
            scrub: 1,
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[150vh] w-full bg-stealth-black flex items-center justify-center overflow-hidden">
       <div ref={imageContainerRef} className="absolute inset-0 w-full h-full flex items-center justify-center origin-center">
          <img 
            src="/core-image.png" 
            alt="Vinsmoke Antigravity Core" 
            className="w-full h-full object-cover opacity-90 mix-blend-screen max-w-none"
          />
       </div>
       <div className="absolute inset-0 bg-gradient-to-t from-stealth-black via-transparent to-stealth-black z-10"></div>
       <div className="absolute inset-0 bg-gradient-to-r from-stealth-black/50 via-transparent to-stealth-black/50 z-10"></div>

       <div ref={textRef} className="relative z-20 text-center max-w-4xl mx-auto px-4 mt-[50vh]">
          <h2 className="text-4xl md:text-7xl font-monument text-white mb-6 tracking-wide drop-shadow-[0_0_25px_rgba(0,242,255,0.4)]">
             THE ANTIGRAVITY <span className="text-electric-cyan">CORE</span>
          </h2>
          <p className="text-white/80 font-jetbrains text-sm md:text-lg tracking-widest leading-loose max-w-2xl mx-auto border-l-2 border-vinsmoke-gold pl-6 text-left drop-shadow-md bg-stealth-black/30 p-4 rounded-xl backdrop-blur-sm">
             Suspended in a magnetic field. Surrounded by swirling blue ionized gas and microscopic ferrofluid droplets that leap between golden gear teeth. A masterpiece of forbidden technology.
          </p>
       </div>
    </section>
  );
}
