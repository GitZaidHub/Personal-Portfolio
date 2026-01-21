
import React from 'react';
import { EXPERIENCE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Sticky Info */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <div className="relative group mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-slate-950 rounded-3xl p-8 border border-slate-800">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 flex items-center justify-center text-4xl font-bold">
                  MZ
                </div>
                <h2 className="text-3xl font-bold mb-2">Mohd Zaid</h2>
                <p className="text-cyan-400 font-bold text-sm tracking-widest uppercase mb-6">Full-Stack Engineer</p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm text-slate-400">Open for opportunities</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                    <span className="text-sm text-slate-400">Bareilly, India</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-slate-400">B.Tech CSE (2022-2026)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 glass rounded-3xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-6 h-1 bg-cyan-500 rounded-full"></span>
                Key Focus
              </h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li>• Generative AI Integration</li>
                <li>• Real-time Scalable Apps</li>
                <li>• Performance Optimization</li>
                <li>• High-End Motion UI</li>
              </ul>
            </div>
          </div>

          {/* Right: Scrollable Narrative */}
          <div className="lg:w-2/3">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black mb-12">THE JOURNEY <span className="text-cyan-500">SO FAR</span></h2>
              
              <div className="space-y-12">
                <div className="relative pl-8 border-l-2 border-slate-800">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950"></div>
                  <h3 className="text-2xl font-bold text-white mb-2">Current Pursuit</h3>
                  <p className="text-slate-400 leading-relaxed mb-4">
                    As a B.Tech CSE student at Future Institute of Engineering & Technology, I'm currently focused on the cutting edge of web technology. My passion lies in creating human-like digital experiences by integrating LLMs and Generative AI into traditional MERN architectures.
                  </p>
                </div>

                {EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-slate-800">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-950"></div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <span className="text-xs font-bold px-3 py-1 bg-slate-800 rounded-full text-slate-300">{exp.period}</span>
                    </div>
                    <p className="text-cyan-400 font-bold text-sm mb-4">{exp.company}</p>
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-400">
                          <span className="text-cyan-500 mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="relative pl-8 border-l-2 border-slate-800">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-950"></div>
                  <h3 className="text-2xl font-bold text-white mb-2">Education</h3>
                  <div className="mb-4">
                    <p className="text-white font-bold">Future Institute of Engineering & Technology</p>
                    <p className="text-sm text-slate-400 italic">Bachelor of Technology - Computer Science (2022 - 2026)</p>
                    <p className="text-cyan-400 font-bold mt-1">GPA: 7.5 / 10</p>
                  </div>
                  <div>
                    <p className="text-white font-bold">L.B.V.M Sr. Sec. School</p>
                    <p className="text-sm text-slate-400 italic">Senior Secondary Education</p>
                    <p className="text-cyan-400 font-bold mt-1">Result: 89%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
