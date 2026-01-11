'use client';

import { motion } from 'framer-motion';
import { FiSearch, FiPenTool, FiCode, FiCheckCircle, FiSend } from 'react-icons/fi';

const steps = [
  {
    icon: FiSearch,
    title: 'Requirement Analysis',
    description: 'Deep dive into your business needs, goals, and technical requirements to create a comprehensive roadmap.',
    step: '01',
  },
  {
    icon: FiPenTool,
    title: 'UI/UX Design',
    description: 'User-centered design process creating intuitive interfaces that enhance user experience and drive conversions.',
    step: '02',
  },
  {
    icon: FiCode,
    title: 'Architecture & Development',
    description: 'Clean, scalable code architecture built with best practices, ensuring maintainability and performance.',
    step: '03',
  },
  {
    icon: FiCheckCircle,
    title: 'Testing & Optimization',
    description: 'Rigorous testing across devices and browsers, performance optimization, and SEO fine-tuning.',
    step: '04',
  },
  {
    icon: FiSend,
    title: 'Launch & Support',
    description: 'Smooth deployment and ongoing support to ensure your platform continues to perform at its best.',
    step: '05',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A proven process that ensures quality, transparency, and results at every stage
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-blue-500 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -10 }}
                  className="relative"
                >
                  <div className="bg-gray-50 rounded-2xl p-6 h-full text-center relative z-10 hover:shadow-xl transition-shadow">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500 mb-4 relative"
                    >
                      <Icon className="text-white text-2xl z-10" />
                      <span className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {step.step}
                      </span>
                    </motion.div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
        </div>
        </div>
      </div>
    </section>
  );
}

