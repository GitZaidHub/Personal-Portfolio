
import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/5 blur-[120px] -z-10 rounded-full" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase leading-none">
              LET'S BUILD <br /><span className="text-cyan-500">TOGETHER.</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Have a visionary project or an exciting role? Drop me a line and let's start a conversation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Social Grid */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-cyan-500 rounded-full"></span>
                Social Links
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {SOCIAL_LINKS.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass p-6 rounded-3xl flex flex-col items-center gap-4 hover:border-cyan-500 hover:bg-slate-900 transition-all"
                  >
                    <div className="p-4 bg-slate-950 rounded-2xl group-hover:text-cyan-400 transition-colors">
                      {link.icon}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Contact Box */}
            <div className="glass p-10 rounded-3xl border border-slate-800">
              <div className="mb-10">
                <h3 className="text-2xl font-bold mb-2">Direct Inquiry</h3>
                <p className="text-sm text-slate-400">Response within 24 hours.</p>
              </div>
              
              <div className="space-y-6">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                  <span className="block text-[10px] font-black uppercase text-slate-500 mb-1">Email Address</span>
                  <a href="mailto:mohzaid035@gmail.com" className="text-lg font-bold hover:text-cyan-400 transition-colors">mohzaid035@gmail.com</a>
                </div>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                  <span className="block text-[10px] font-black uppercase text-slate-500 mb-1">Phone / WhatsApp</span>
                  <a href="tel:+919058699932" className="text-lg font-bold hover:text-cyan-400 transition-colors">+91 9058699932</a>
                </div>
                <a 
                  href="mailto:mohzaid035@gmail.com" 
                  className="w-full flex items-center justify-center gap-3 py-5 bg-cyan-500 text-slate-950 font-black rounded-full uppercase tracking-widest text-sm hover:bg-cyan-400 hover:scale-[1.02] transition-all shadow-xl shadow-cyan-900/20 active:scale-95"
                >
                  Send a Message <Send size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
