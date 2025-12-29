import React from 'react';
import { Experience as ExperienceType } from '../types';

interface ExperienceProps {
  experience: ExperienceType[];
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  return (
    <section className="py-20 px-6 bg-dark text-white border-t border-slate-800">
      <div className="max-w-4xl mx-auto">
         <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-8 h-1 bg-secondary rounded-full"></span>
          Professional Experience
        </h2>

        <div className="space-y-12 relative border-l-2 border-slate-700 ml-4 md:ml-0 md:pl-8">
          {experience.map((job, idx) => (
            <div key={idx} className="relative pl-8 md:pl-0">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] md:-left-[41px] top-0 w-5 h-5 bg-secondary rounded-full border-4 border-dark"></div>
              
              <div className="mb-2">
                <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-slate-400 font-mono text-sm mt-1">
                  <span className="text-secondary">{job.company}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{job.period}</span>
                </div>
              </div>
              
              <ul className="mt-4 space-y-2 text-slate-300">
                {job.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 bg-slate-500 rounded-full flex-shrink-0"></span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;