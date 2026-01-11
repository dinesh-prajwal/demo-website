'use client';

import { motion } from 'framer-motion';
import { FiCpu, FiBarChart, FiZap, FiTarget } from 'react-icons/fi';

const aiFeatures = [
  {
    icon: FiCpu,
    title: 'AI-Powered Automation',
    description: 'Streamline repetitive tasks and workflows with intelligent automation that learns and adapts.',
  },
  {
    icon: FiBarChart,
    title: 'Smart Analytics',
    description: 'Advanced data analytics and insights powered by machine learning to drive informed decisions.',
  },
  {
    icon: FiTarget,
    title: 'Recommendation Systems',
    description: 'Personalized user experiences with intelligent recommendation engines that boost engagement.',
  },
  {
    icon: FiZap,
    title: 'Performance Optimization',
    description: 'AI-driven optimization for faster load times, better resource management, and enhanced UX.',
  },
];

export default function AIFocus() {
  return (
    <section id="ai-focus" className="py-24 bg-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI & Future-Ready Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We integrate cutting-edge AI technology not as hype, but as practical value-additions that solve real business problems and drive measurable results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 5,
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="bg-gray-50 rounded-xl p-8 border border-gray-200 shadow-lg"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-xl bg-blue-500 flex items-center justify-center mb-6"
                >
                  <Icon className="text-white text-2xl" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-lg"
        >
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Our AI implementations are designed with <span className="font-bold text-gray-900">practicality and ROI</span> in mind. 
            We focus on solutions that deliver tangible business value, not just technological novelty.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

