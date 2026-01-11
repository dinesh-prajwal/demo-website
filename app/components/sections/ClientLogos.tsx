"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Company logos data
// Replace logo paths with actual logo images from /public/logos/ folder
const companies = [
  {
    name: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    initial: "G",
  },
  {
    name: "Microsoft",
    logo: "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31",
    initial: "M",
  },
  {
    name: "Amazon",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Amazon-Logo.png",
    initial: "A",
  },
  {
    name: "Apple",
    logo: "https://www.apple.com/v/apple-logo/gr/images/overview/apple-logo-white.png",
    initial: "A",
  },
  {
    name: "Meta",
    logo: "https://logos-world.net/wp-content/uploads/2021/10/Meta-Logo.png",
    initial: "M",
  },
  {
    name: "Netflix",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Netflix-Logo.png",
    initial: "N",
  },
  {
    name: "Adobe",
    logo: "https://logos-world.net/wp-content/uploads/2021/10/Meta-Logo.png",
    initial: "A",
  },
  {
    name: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    initial: "G",
  },
  {
    name: "Oracle",
    logo: "https://logos-world.net/wp-content/uploads/2020/09/Oracle-Logo.png",
    initial: "O",
  },
  {
    name: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    initial: "G",
  },
  {
    name: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    initial: "G",
  },
  {
    name: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    initial: "G",
  },
];

// Duplicate array for seamless infinite loop (3 copies for smooth transition)
const duplicatedCompanies = [...companies, ...companies, ...companies];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800 overflow-hidden relative">
      <div className="w-full">
        {/* Section Header */}
        <div className="text-center mb-12 px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Trusted by Leading Companies
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Join hundreds of businesses that trust Rimaltics
          </p>
        </div>

        {/* Scrolling Logos Container */}
        <div className="relative">
          {/* Gradient Overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Logos - Infinite Loop */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-12 md:gap-16 lg:gap-20 items-center"
              animate={{
                x: ["0%", "-33.333%"], // Move by one-third since we have 3 copies
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 50,
                  ease: "linear",
                },
              }}
              style={{
                width: "max-content",
              }}
            >
              {duplicatedCompanies.map((company, index) => (
                <motion.div
                  key={`${company.name}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Logo Container */}
                  <div className="flex items-center justify-center w-32 h-16 md:w-40 md:h-20 px-4 opacity-60 hover:opacity-100 transition-opacity">
                    {company.logo ? (
                      <Image
                        src={company.logo}
                        alt={company.name}
                        width={160}
                        height={80}
                        className="object-contain max-h-16 md:max-h-20 w-auto grayscale hover:grayscale-0 transition-all"
                      />
                    ) : (
                      <div className="text-gray-400 dark:text-gray-500 text-xl md:text-2xl font-bold hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-default">
                        {company.initial}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors group"
          >
            View all customers
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
