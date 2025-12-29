import React from 'react';
import { SkillCategory } from '../types';

interface SkillsProps {
  skills: SkillCategory[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section className="py-20 px-6 bg-darker text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-8 h-1 bg-primary rounded-full"></span>
          Technical Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, idx) => (
            <div 
              key={idx} 
              className="bg-surface p-6 rounded-xl border border-slate-700 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-primary font-mono border-b border-slate-700 pb-2 inline-block">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-3 py-1 bg-darker text-slate-300 text-sm rounded-md border border-slate-800 hover:text-white hover:border-slate-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;