
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.2
      });

      gsap.from('.hero-badge', {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: 'back.out(1.7)'
      });

      // Mouse parallax
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(parallaxRef.current, {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Parallax Background Elements */}
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-32 h-32 border border-cyan-500/20 rounded-2xl rotate-12" />
        <div className="absolute bottom-[20%] right-[10%] w-48 h-48 border border-blue-500/20 rounded-full" />
        <div className="absolute top-[60%] right-[15%] w-24 h-24 bg-cyan-500/5 blur-xl rounded-full" />
      </div>

      <div className="container mx-auto px-6 text-center z-10">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-8">
          <Sparkles size={14} /> Open to work | relocate | remote
        </div>
        
        <h1 ref={textRef} className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-6">
          <span className="hero-title block text-slate-100">CRAFTING DIGITAL</span>
          <span className="hero-title block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">INTELLIGENCE.</span>
        </h1>

        <p className="hero-title max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-medium mb-12">
          Hi, I'm <span className="text-white">Mohd Zaid</span>. A Full-Stack Developer exploring the intersection of <span className="text-cyan-400">Generative AI</span> and scalable web architecture.
        </p>

        <div className="hero-title flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#projects" 
            className="group relative px-8 py-4 bg-white text-slate-950 font-bold rounded-full overflow-hidden transition-all hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 font-bold rounded-full transition-all"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-cyan-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
