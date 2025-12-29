import React from 'react';
import { ResumeData } from '../types';

interface HeroProps {
  data: ResumeData;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-darker to-dark text-white px-6">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl w-full text-center z-10 space-y-8">
        <div className="inline-block px-3 py-1 border border-primary/30 rounded-full bg-primary/5 text-primary text-sm font-mono mb-4 animate-pulse">
          Agentic AI Enthusiast
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
          {data.name}
        </h1>
        
        <h2 className="text-xl md:text-2xl text-slate-400 font-light font-mono">
          {data.title}
        </h2>

        <p className="max-w-2xl mx-auto text-slate-300 leading-relaxed text-lg">
          {data.summary}
        </p>

        <div className="flex justify-center gap-6 mt-8">
          {data.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-surface border border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all duration-300 transform hover:-translate-y-1"
            >
              {social.platform}
            </a>
          ))}
        </div>

        <div className="mt-16 animate-bounce text-slate-500">
          <p className="text-sm uppercase tracking-widest mb-2">Scroll to explore</p>
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;