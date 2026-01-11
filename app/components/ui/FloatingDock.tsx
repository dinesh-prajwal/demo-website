'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DockItem {
  icon: ReactNode;
  label: string;
  href: string;
  color?: string;
}

interface FloatingDockProps {
  items: DockItem[];
  className?: string;
}

export default function FloatingDock({ items, className }: FloatingDockProps) {
  return (
    <div className={cn("fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 hidden md:block", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center gap-1.5 px-3 py-2.5 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-full border border-gray-200 dark:border-gray-700 shadow-2xl"
      >
        {items.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -6 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "w-11 h-11 rounded-lg flex items-center justify-center",
              "bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200",
              "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white",
              "border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600",
              "shadow-md hover:shadow-lg",
              "group relative",
              item.color
            )}
            aria-label={item.label}
            title={item.label}
          >
            <span className="relative z-10">{item.icon}</span>
            {/* Tooltip */}
            <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}

