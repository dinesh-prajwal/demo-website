'use client';

import { motion } from 'framer-motion';
import Card from '../ui/Card';
import Button from '../ui/Button';
import {
  FiCode,
  FiLayers,
  FiShoppingCart,
  FiHeart,
  FiTrendingUp,
  FiCpu,
} from 'react-icons/fi';

const services = [
  {
    icon: FiCode,
    title: 'Web Design & Development',
    description: 'Custom, responsive websites built with modern technologies. From landing pages to complex web applications, we deliver pixel-perfect designs.',
    color: 'bg-blue-500',
  },
  {
    icon: FiLayers,
    title: 'UI/UX Design',
    description: 'User-centered design that creates intuitive, engaging experiences. We transform ideas into beautiful, functional interfaces that users love.',
    color: 'bg-purple-500',
  },
  {
    icon: FiTrendingUp,
    title: 'Digital Marketing',
    description: 'Comprehensive marketing strategies including SEO, social media, content marketing, and paid advertising to grow your online presence.',
    color: 'bg-orange-500',
  },
  {
    icon: FiShoppingCart,
    title: 'E-commerce Solutions',
    description: 'Complete online store platforms with payment integration, inventory management, and analytics to boost your sales.',
    color: 'bg-green-500',
  },
  {
    icon: FiCpu,
    title: 'AI-Enhanced Features',
    description: 'Intelligent automation, analytics, and AI-powered features to streamline operations and enhance user experience.',
    color: 'bg-indigo-500',
  },
  {
    icon: FiHeart,
    title: 'Brand Identity',
    description: 'Complete brand identity design including logos, color schemes, typography, and brand guidelines that reflect your values.',
    color: 'bg-red-500',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to transform your digital presence and drive business growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full flex flex-col group cursor-pointer">
                  <motion.div
                    whileHover={{ rotateY: 15, rotateX: 5 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="mb-4"
                  >
                    <div className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="text-white text-2xl" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 flex-grow">
                    {service.description}
                  </p>
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-gray-50">
                    Learn More
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

