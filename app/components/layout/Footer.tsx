'use client';

import { motion } from 'framer-motion';
import { 
  FiGithub, 
  FiLinkedin, 
  FiTwitter, 
  FiMail, 
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiGlobe,
  FiShare2,
  FiLink
} from 'react-icons/fi';
import FloatingDock from '../ui/FloatingDock';

const footerLinks = {
  services: [
    'Web Development',
    'Digital Marketing',
    'AI Solutions',
    'E-commerce',
  ],
  company: [
    'About Us',
    'Our Process',
    'Case Studies',
    'Careers',
  ],
  resources: [
    'Blog',
    'Documentation',
    'Support',
    'Privacy Policy',
  ],
};

const socialLinks = [
  { 
    icon: <FiGithub size={20} />, 
    href: 'https://github.com/rimaltics', 
    label: 'GitHub',
    color: 'hover:text-gray-100'
  },
  { 
    icon: <FiLinkedin size={20} />, 
    href: 'https://linkedin.com/company/rimaltics', 
    label: 'LinkedIn',
    color: 'hover:text-blue-400'
  },
  { 
    icon: <FiTwitter size={20} />, 
    href: 'https://twitter.com/rimaltics', 
    label: 'Twitter',
    color: 'hover:text-blue-400'
  },
  { 
    icon: <FiFacebook size={20} />, 
    href: 'https://facebook.com/rimaltics', 
    label: 'Facebook',
    color: 'hover:text-blue-500'
  },
  { 
    icon: <FiInstagram size={20} />, 
    href: 'https://instagram.com/rimaltics', 
    label: 'Instagram',
    color: 'hover:text-pink-400'
  },
  { 
    icon: <FiYoutube size={20} />, 
    href: 'https://youtube.com/@rimaltics', 
    label: 'YouTube',
    color: 'hover:text-red-400'
  },
  { 
    icon: <FiShare2 size={20} />, 
    href: 'https://dribbble.com/rimaltics', 
    label: 'Dribbble',
    color: 'hover:text-pink-500'
  },
  { 
    icon: <FiLink size={20} />, 
    href: 'https://behance.net/rimaltics', 
    label: 'Behance',
    color: 'hover:text-blue-500'
  },
  { 
    icon: <FiMail size={20} />, 
    href: 'mailto:hello@rimaltics.com', 
    label: 'Email',
    color: 'hover:text-orange-400'
  },
  { 
    icon: <FiGlobe size={20} />, 
    href: 'https://rimaltics.com', 
    label: 'Website',
    color: 'hover:text-green-400'
  },
];

export default function Footer() {
  return (
    <>
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                Rimaltics
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Full-service IT consultancy & digital marketing agency specializing in 
                scalable, custom-built solutions that drive business growth.
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.slice(0, 4).map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-400"
                      aria-label={social.label}
                    >
                      {Icon}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-gray-900 font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                {footerLinks.resources.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} Rimaltics. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Dock for Social Media */}
      <FloatingDock items={socialLinks} />
    </>
  );
}
