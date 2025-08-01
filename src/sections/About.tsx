'use client';

import { motion } from 'framer-motion';
import { personalInfo, education } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              {personalInfo.description}
            </p>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white mb-4">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-300">
                    <strong className="text-white">Location:</strong> {personalInfo.location}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-300">
                    <strong className="text-white">Current Role:</strong> Software Developer at CRED
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-300">
                    <strong className="text-white">Experience:</strong> 5+ years
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Education Card */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-4">Education</h3>
              <div className="space-y-2">
                <h4 className="text-orange-500 font-medium">{education.institution}</h4>
                <p className="text-gray-300">{education.degree}</p>
                <p className="text-gray-400 text-sm">{education.duration}</p>
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-700">
                <div className="text-2xl font-bold text-orange-500">5+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-700">
                <div className="text-2xl font-bold text-orange-500">7</div>
                <div className="text-sm text-gray-400">K8s Clusters</div>
              </div>
              <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-700">
                <div className="text-2xl font-bold text-orange-500">99.9%</div>
                <div className="text-sm text-gray-400">System Uptime</div>
              </div>
              <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-700">
                <div className="text-2xl font-bold text-orange-500">75%</div>
                <div className="text-sm text-gray-400">Alert Reduction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}