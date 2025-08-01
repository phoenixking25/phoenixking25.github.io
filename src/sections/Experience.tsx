'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Professional <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A timeline of my journey through innovative companies and impactful projects
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-gray-700"></div>
              )}
              
              {/* Timeline dot */}
              <div className="absolute left-4 top-8 w-5 h-5 bg-orange-500 rounded-full border-4 border-gray-900 z-10"></div>

              <div className="ml-16">
                <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-orange-500/50 transition-all duration-300">
                  {/* Company Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                        {experience.company}
                        {experience.current && (
                          <span className="ml-3 px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full">
                            Current
                          </span>
                        )}
                      </h3>
                      <h4 className="text-lg text-orange-500 font-semibold">{experience.position}</h4>
                      <p className="text-gray-400">{experience.location}</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium">
                        {experience.duration}
                      </span>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h5 className="text-white font-semibold mb-4">Key Achievements:</h5>
                    <ul className="space-y-3">
                      {experience.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start space-x-3 text-gray-300">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h5 className="text-white font-semibold mb-3">Technologies:</h5>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-gray-900 text-orange-400 px-3 py-1 rounded-full text-sm border border-orange-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}