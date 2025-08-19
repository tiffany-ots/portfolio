import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Mon Parcours
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un aperçu de mon évolution professionnelle et de ma formation académique dans le domaine du développement web.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-600 transform md:-translate-x-1/2"></div>

            {portfolioData.experience.map((item, index) => {
              const isWork = item.type === 'work';
              const isEven = index % 2 === 0;
              const Icon = isWork ? Briefcase : GraduationCap;

              return (
                <div
                  key={item.id}
                  className={`relative flex items-center mb-12 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 transform md:-translate-x-1/2 z-10">
                    <div className={`w-4 h-4 rounded-full border-4 border-white ${
                      isWork ? 'bg-indigo-500' : 'bg-purple-500'
                    } shadow-lg`}></div>
                  </div>

                  {/* Content Card */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${
                    isEven ? 'md:pr-8' : 'md:pl-8'
                  }`}>
                    <div className={`group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 ${
                      isWork ? 'border-l-4 border-indigo-500' : 'border-l-4 border-purple-500'
                    }`}>
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                        isWork ? 'bg-indigo-100 text-indigo-600' : 'bg-purple-100 text-purple-600'
                      }`}>
                        <Icon size={24} />
                      </div>

                      {/* Period */}
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar size={16} className="text-gray-400" />
                        <span className="text-sm font-medium text-gray-500">
                          {item.period}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                        {item.title}
                      </h3>

                      {/* Company */}
                      <div className="flex items-center space-x-2 mb-3">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="font-medium text-gray-700">
                          {item.company}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Type Badge */}
                      <div className="mt-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isWork 
                            ? 'bg-indigo-50 text-indigo-600' 
                            : 'bg-purple-50 text-purple-600'
                        }`}>
                          {isWork ? 'Expérience' : 'Formation'}
                        </span>
                      </div>

                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>

                  {/* Spacer for desktop */}
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              );
            })}
          </div>

          {/* Skills Section */}
          <div className="mt-20 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Compétences Techniques
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {portfolioData.skills.map((skill, index) => (
                <div
                  key={index}
                  className="group text-center p-4 rounded-lg border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50 transition-all duration-200"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-lg">
                      {skill.substring(0, 1)}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute right-0 top-1/4 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl"></div>
      <div className="absolute left-0 bottom-1/4 w-48 h-48 bg-purple-200/30 rounded-full blur-2xl"></div>
    </section>
  );
};

export default Experience;