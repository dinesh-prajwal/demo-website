'use client';

import { motion } from 'framer-motion';
import {
  FiShoppingBag,
  FiHeart,
  FiTrendingUp,
  FiBriefcase,
  FiBook,
  FiCloud,
} from 'react-icons/fi';

const industries = [
  {
    icon: FiShoppingBag,
    name: 'E-commerce',
    description: 'Scalable online stores with seamless checkout and inventory management',
    color: 'bg-green-500',
  },
  {
    icon: FiHeart,
    name: 'Healthcare',
    description: 'HIPAA-compliant solutions for clinics, hospitals, and medical practices',
    color: 'bg-red-500',
  },
  {
    icon: FiTrendingUp,
    name: 'Startups',
    description: 'MVP development and rapid scaling solutions for growing businesses',
    color: 'bg-blue-500',
  },
  {
    icon: FiBriefcase,
    name: 'Enterprises',
    description: 'Large-scale systems with enterprise-grade security and architecture',
    color: 'bg-purple-500',
  },
  {
    icon: FiBook,
    name: 'Education',
    description: 'Learning management systems and educational platforms',
    color: 'bg-indigo-500',
  },
  {
    icon: FiCloud,
    name: 'SaaS Platforms',
    description: 'Multi-tenant SaaS applications with subscription management',
    color: 'bg-orange-500',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Industries We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Specialized solutions tailored to your industry's unique challenges and requirements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`w-20 h-20 rounded-2xl ${industry.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <Icon className="text-white text-3xl" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {industry.name}
                  </h3>
                  <p className="text-gray-600">
                    {industry.description}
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

