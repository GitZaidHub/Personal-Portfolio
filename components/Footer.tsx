
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-black tracking-tighter">ZAID<span className="text-cyan-500">.</span></h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">BORN TO CODE, DESIGNED TO SCALE.</p>
          </div>
          
          <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          </div>

          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">
            © 2026 MOHD ZAID. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
