import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FRAME_COUNT = 150;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  
  // Store loaded images
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    // Preload images
    const loadImages = () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
        imagesRef.current.push(img);
      }
    };
    loadImages();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Draw the first frame once it's loaded
    const initialImg = imagesRef.current[0];
    if (initialImg) {
      initialImg.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(initialImg, 0, 0, canvas.width, canvas.height);
      };
    }

    const frameState = { current: 0 };

    const ctx = gsap.context(() => {
      // Scrub through frames on scroll
      gsap.to(frameState, {
        current: FRAME_COUNT - 1,
        snap: 'current',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=4000', // 4000px of scrolling for the sequence
          scrub: true, // Strict mapping to scrollbar (no lag)
          pin: true, // Let GSAP handle the sticky behavior
        },
        onUpdate: () => {
          const frameIndex = frameState.current;
          const imgToDraw = imagesRef.current[frameIndex];
          if (imgToDraw && imgToDraw.complete) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(imgToDraw, 0, 0, canvas.width, canvas.height);
          }
        }
      });

      // Fade out text overlay during scrub
      gsap.to(textRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1000',
          scrub: true,
        },
      });

      gsap.to(scrollPromptRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=500',
          scrub: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* The sequence canvas */}
      <canvas
        ref={canvasRef}
        width={1920} // Higher res buffer
        height={1080}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full object-cover"
      />

      {/* Gradient fade to transition into stealth-black for the next section */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 80%, #0A0A0A 100%)', opacity: 1 }}></div>

      <div ref={textRef} className="absolute z-10 text-center flex flex-col items-center gap-6 p-4 mix-blend-difference pointer-events-none">
        <h1 className="text-5xl md:text-8xl font-monument tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
          VINSMOKE
        </h1>
        <p className="text-electric-cyan text-sm md:text-base uppercase tracking-[0.3em]">
          Zero-G stealth technology
        </p>
      </div>

      <div ref={scrollPromptRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 z-30 pointer-events-none mix-blend-difference">
        <span className="text-xs text-vinsmoke-gold/80 uppercase tracking-widest font-bold">Initiate Descent</span>
        <div className="w-[2px] h-16 bg-gradient-to-b from-vinsmoke-gold to-transparent"></div>
      </div>
    </section>
  );
}
