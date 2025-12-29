import React from 'react';
import { RESUME_DATA } from './constants';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="bg-darker min-h-screen text-slate-200 font-sans selection:bg-primary/30">
      
      {/* Navigation (Simple Anchor Links) */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-darker/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-white">MA<span className="text-primary">.</span></div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
             <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-primary transition-colors">Home</button>
             <button onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">Skills</button>
             <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">Experience</button>
             <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">Projects</button>
          </div>
        </div>
      </nav>

      <main>
        <Hero data={RESUME_DATA} />
        
        <div id="skills">
          <Skills skills={RESUME_DATA.skills} />
        </div>
        
        <div id="experience">
          <Experience experience={RESUME_DATA.experience} />
        </div>
        
        <div id="projects">
          <Projects projects={RESUME_DATA.projects} />
        </div>

        {/* Footer */}
        <footer className="py-12 bg-darker border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {RESUME_DATA.name}. Built with logic & code.</p>
          <p className="mt-2 text-xs opacity-60">Powered by React, Tailwind & Gemini AI</p>
        </footer>
      </main>

      <ChatWidget />
    </div>
  );
};

export default App;