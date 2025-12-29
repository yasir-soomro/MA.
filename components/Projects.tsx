import React from 'react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section className="py-20 px-6 bg-darker text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-8 h-1 bg-purple-500 rounded-full"></span>
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="group bg-surface p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded uppercase font-bold tracking-wider">
                  {project.type}
                </span>
                <div className="text-slate-600 group-hover:text-purple-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-white text-slate-100">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
                {project.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="text-xs text-slate-500 font-mono">
                    #{tech}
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

export default Projects;