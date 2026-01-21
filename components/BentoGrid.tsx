
import React, { useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, Sparkles, Terminal, Layers } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BentoGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-based parallax for background highlights
      gsap.to('.bg-parallax', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Individual card reveal animation
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none none',
            }
          }
        );
      });

      // Individual card mouse parallax
      cardsRef.current.forEach((card) => {
        if (!card) return;

        const bgIcon = card.querySelector('.parallax-icon');
        const content = card.querySelector('.card-content');

        const handleMouseMove = (e: MouseEvent) => {
          const { left, top, width, height } = card.getBoundingClientRect();
          const x = (e.clientX - left) / width - 0.5;
          const y = (e.clientY - top) / height - 0.5;

          if (bgIcon) {
            gsap.to(bgIcon, {
              x: x * 40,
              y: y * 40,
              duration: 0.6,
              ease: 'power2.out'
            });
          }

          if (content) {
            gsap.to(content, {
              x: x * 10,
              y: y * 10,
              duration: 0.6,
              ease: 'power2.out'
            });
          }
        };

        const handleMouseLeave = () => {
          gsap.to([bgIcon, content], {
            x: 0,
            y: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.3)'
          });
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          card.removeEventListener('mousemove', handleMouseMove);
          card.removeEventListener('mouseleave', handleMouseLeave);
        };
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Background parallax radial highlight */}
      <div className="bg-parallax absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-cyan-500/5 blur-[160px] -z-10 rounded-full" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="reveal-text">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-cyan-500"></div>
              <span className="text-cyan-500 font-black tracking-[0.2em] text-xs uppercase">Portfolio Showcase</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              ACTIVE <span className="text-slate-600">PROJECTS</span>
            </h2>
          </div>
          <p className="text-slate-400 max-w-md md:text-right leading-relaxed border-l-2 md:border-l-0 md:border-r-2 border-slate-800 pl-6 md:pl-0 md:pr-6 py-2">
            Explore my featured projects showcasing expertise in full-stack development, cloud architecture, and scalable solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5 h-auto md:h-[850px]">
          {PROJECTS.map((project, idx) => {
            const isLarge = project.size === 'large';
            const gridClasses = {
              large: 'md:col-span-2 md:row-span-2',
              medium: 'md:col-span-2 md:row-span-1',
              small: 'md:col-span-1 md:row-span-1'
            }[project.size];

            return (
              <div 
                key={project.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/40 backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[10px_10px_30px_0px_rgba(0,0,0,0.5)] ${gridClasses}`}
              >
                {/* Parallax Icon/Background Element */}
                <div className="parallax-icon absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  {isLarge ? (
                    <Sparkles size={240} strokeWidth={0.5} className="text-cyan-400" />
                  ) : (
                    <Layers size={140} strokeWidth={0.5} className="text-slate-400" />
                  )}
                </div>
                
                {/* Card Content Wrapper */}
                <div className={`card-content relative z-10 p-8 flex flex-col h-full ${isLarge ? 'justify-between' : 'justify-start'}`}>
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/30 transition-colors`}>
                          {isLarge ? <Terminal size={20} className="text-cyan-400" /> : <Layers size={18} className="text-slate-400" />}
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{project.category}</span>
                      </div>
                      {isLarge && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span> Flagship
                        </span>
                      )}
                    </div>

                    <h3 className={`${isLarge ? 'text-4xl' : 'text-2xl'} font-black mb-4 group-hover:text-cyan-400 transition-colors tracking-tight`}>
                      {project.title}
                    </h3>
                    
                    <p className={`text-slate-400 leading-relaxed mb-8 ${isLarge ? 'text-lg max-w-md' : 'text-sm'}`}>
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span key={t} className="px-3 py-1 bg-slate-950/50 border border-slate-800 rounded-lg text-[10px] text-slate-300 uppercase font-black tracking-wider group-hover:border-slate-700 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-cyan-500 hover:text-cyan-400 transition-all hover:-translate-y-1 active:scale-95 shadow-xl"
                        aria-label="View Source on GitHub"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.link ? (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-4 bg-white text-slate-950 font-black rounded-2xl hover:bg-cyan-400 transition-all hover:-translate-y-1 active:scale-95 shadow-lg shadow-white/5"
                      >
                        Launch Project <ExternalLink size={18} />
                      </a>
                    ) : (
                      <div className="flex-1 flex items-center justify-center gap-2 py-4 bg-slate-800/50 text-slate-500 font-bold rounded-2xl border border-dashed border-slate-700 cursor-not-allowed text-sm">
                        Implementation Pending
                      </div>
                    )}
                  </div>
                </div>

                {/* Subtle bottom glow on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-500" />
              </div>
            );
          })}
          
          {/* Enhanced CTA Card with Parallax */}
          <div 
            ref={(el) => (cardsRef.current[PROJECTS.length] = el)}
            className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-[2rem] border-2 border-dashed border-slate-800 hover:border-cyan-500/50 transition-all duration-500 flex flex-col items-center justify-center text-center p-8 bg-slate-900/10 hover:bg-slate-900/40"
          >
            <div className="parallax-icon relative mb-6">
              <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full scale-150 group-hover:scale-125 transition-transform" />
              <div className="relative w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:text-cyan-400 transition-all group-hover:rotate-12">
                <Github size={32} />
              </div>
            </div>
            <div className="card-content">
              <h4 className="text-xl font-black mb-2 uppercase tracking-tighter">Code Archive</h4>
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest leading-tight">
                Explore 20+ repositories <br />on my GitHub profile.
              </p>
            </div>
            <a 
              href="https://github.com/GitZaidHub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute inset-0 z-20"
              aria-label="Visit GitHub"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
