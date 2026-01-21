
import React from 'react';
import { SKILLS } from '../constants';

const TechStack: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">TECH <span className="text-cyan-500">ECOSYSTEM</span></h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A multi-faceted toolkit designed for building intelligent, reactive, and user-centric web platforms.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SKILLS.map((skill) => (
            <div 
              key={skill.name}
              className="group relative bg-slate-900/80 border border-slate-800 p-8 rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-cyan-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
              
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              
              <h3 className="font-bold text-white mb-1">{skill.name}</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-cyan-500 mb-4">{skill.level}</p>
              
              {/* Hover Detail Panel */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-950 translate-y-full group-hover:translate-y-0 transition-transform duration-300 border-t border-slate-800">
                <div className="flex flex-wrap justify-center gap-1">
                  {skill.subSkills.map(sub => (
                    <span key={sub} className="text-[8px] bg-slate-900 px-2 py-0.5 rounded text-slate-400 border border-slate-800">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Supplementary Certifications */}
        <div className="mt-16 p-8 glass rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-2xl">🎓</div>
            <div>
              <h4 className="text-xl font-bold">Web Development Bootcamp</h4>
              <p className="text-slate-400 text-sm italic">Angela Yu - Udemy Full Stack Development</p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-bold border border-cyan-500/20">Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
