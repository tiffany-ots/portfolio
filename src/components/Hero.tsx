import React from 'react';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-indigo-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-purple-200/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-pink-200/40 rounded-full blur-lg animate-bounce delay-500"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Avatar */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <img
                src={portfolioData.personal.avatar}
                alt={portfolioData.personal.name}
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Name and Title */}
          <div className="mb-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 animate-fade-in">
              {portfolioData.personal.name}
            </h1>
            <p className="text-xl md:text-2xl text-indigo-600 font-medium animate-slide-up">
              {portfolioData.personal.title}
            </p>
          </div>

          {/* Bio */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up delay-300">
            {portfolioData.personal.bio}
          </p>

          {/* Skills */}
          <div className="mb-8 animate-slide-up delay-500">
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {portfolioData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full text-sm md:text-base font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up delay-700">
            <button
              onClick={scrollToProjects}
              className="group px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
            >
              <span>Voir mes projets</span>
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </button>
            
            <a
              href={portfolioData.personal.cvLink}
              className="px-8 py-4 border-2 border-indigo-500 text-indigo-600 rounded-full font-semibold text-lg hover:bg-indigo-500 hover:text-white transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <Download size={20} />
              <span>Télécharger CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 animate-slide-up delay-1000">
            <a
              href={portfolioData.social.linkedin}
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-indigo-600 hover:bg-white shadow-md hover:shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={portfolioData.social.github}
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-indigo-600 hover:bg-white shadow-md hover:shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href={`mailto:${portfolioData.social.email}`}
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-indigo-600 hover:bg-white shadow-md hover:shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToProjects} className="p-2 text-indigo-500">
          <ArrowDown size={32} />
        </button>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
          animation-fill-mode: both;
        }
        
        .delay-500 {
          animation-delay: 0.5s;
          animation-fill-mode: both;
        }
        
        .delay-700 {
          animation-delay: 0.7s;
          animation-fill-mode: both;
        }
        
        .delay-1000 {
          animation-delay: 1s;
          animation-fill-mode: both;
        }
      `}</style>
    </section>
  );
};

export default Hero;