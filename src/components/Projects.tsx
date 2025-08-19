import React, { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Mes Projets
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez quelques-unes de mes réalisations récentes, alliant créativité technique et expérience utilisateur optimale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {portfolioData.projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                project.featured ? 'lg:col-span-2 xl:col-span-1' : ''
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star size={14} fill="currentColor" />
                  <span>Featured</span>
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <a
                    href={project.githubLink}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-800 hover:bg-white transform hover:scale-110 transition-all duration-200"
                    title="Voir sur GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-800 hover:bg-white transform hover:scale-110 transition-all duration-200">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium hover:bg-indigo-100 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <a
                    href={project.githubLink}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600 transition-colors"
                  >
                    <Github size={16} />
                    <span className="font-medium">Code source</span>
                  </a>
                  
                  <button className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                    <span>Voir détails</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div 
                className={`absolute inset-0 border-2 border-transparent rounded-2xl transition-colors duration-300 ${
                  hoveredProject === project.id ? 'border-indigo-200' : ''
                }`}
              ></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Vous voulez voir plus de mes réalisations ?
          </p>
          <a
            href={portfolioData.social.github}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gray-800 text-white rounded-full font-semibold hover:bg-gray-900 transform hover:scale-105 transition-all duration-200"
          >
            <Github size={20} />
            <span>Voir tous mes projets sur GitHub</span>
          </a>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute left-0 top-1/2 w-32 h-32 bg-indigo-100 rounded-full opacity-50 blur-2xl -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute right-0 bottom-1/4 w-48 h-48 bg-purple-100 rounded-full opacity-30 blur-2xl translate-x-1/2"></div>
    </section>
  );
};

export default Projects;