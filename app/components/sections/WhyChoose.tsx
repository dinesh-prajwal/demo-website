'use client';

import { motion } from 'framer-motion';
import {
  FiCheckCircle,
  FiZap,
  FiSearch,
  FiActivity,
  FiSmartphone,
  FiHeadphones,
  FiTarget,
} from 'react-icons/fi';

const features = [
  {
    icon: FiCheckCircle,
    title: '100% Custom-Built Solutions',
    description: 'No templates or generic frameworks. Every solution is tailored to your specific needs.',
  },
  {
    icon: FiZap,
    title: 'Scalable & Clean Architecture',
    description: 'Built with future growth in mind. Clean, maintainable code that scales effortlessly.',
  },
  {
    icon: FiSearch,
    title: 'SEO-Optimized Code',
    description: 'Performance and SEO built-in from the ground up, ensuring maximum visibility.',
  },
  {
    icon: FiActivity,
    title: 'Performance-Focused Development',
    description: 'Lightning-fast load times and optimal user experience across all devices.',
  },
  {
    icon: FiSmartphone,
    title: 'Responsive Across All Devices',
    description: 'Perfect experience on desktop, tablet, and mobile with pixel-perfect precision.',
  },
  {
    icon: FiHeadphones,
    title: 'Long-Term Technical Support',
    description: 'Ongoing maintenance and support to keep your systems running smoothly.',
  },
  {
    icon: FiTarget,
    title: 'Business-First Approach',
    description: 'Every decision is made with your business goals and ROI in mind.',
  },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Rimaltics?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We combine technical excellence with business acumen to deliver results that matter
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="flex items-start space-x-4 p-6 rounded-xl bg-gray-50 hover:shadow-lg transition-shadow"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
                    <Icon className="text-white text-xl" />
                  </div>
                </motion.div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

