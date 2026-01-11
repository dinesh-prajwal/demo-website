"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";
import { FlipWords } from "../ui/FlipWords";
import {
  FiArrowRight,
  FiCheck,
  FiSend,
  FiMessageCircle,
  FiStar,
  FiUsers,
  FiAward,
  FiZap,
  FiSearch,
  FiUser,
  FiBriefcase,
  FiCheckCircle,
} from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-gray-900 perspective-3d">
      {/* 3D Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div
          className="absolute inset-0 transform-3d"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            transform: "translateZ(-100px) rotateX(60deg)",
          }}
        />
      </div>

      {/* 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none transform-3d">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.15, 0.08],
            rotateY: [0, 5, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-3xl"
          style={{ transform: "translateZ(-200px)" }}
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.08, 0.15, 0.08],
            rotateY: [0, -5, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600 dark:bg-blue-500 rounded-full blur-3xl"
          style={{ transform: "translateZ(-150px)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <div className="text-left space-y-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.5 }}
              className="card-3d inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/30 dark:border-blue-400/30 depth-shadow"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                AI-ENHANCED DEVELOPMENT
              </span>
            </motion.div>

            {/* Headline with Flip Words Animation */}
            <motion.h1
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight transform-3d"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span style={{ transform: "translateZ(30px)" }}>World-Class{" "}</span>
              <FlipWords
                words={[
                  "Web Design",
                  "UI/UX Design",
                  "Digital Solutions",
                  "Web Development",
                  "E-commerce",
                ]}
                duration={3000}
                className="text-blue-600 dark:text-blue-400"
              />{" "}
              <span style={{ transform: "translateZ(30px)" }}>, UI/UX &{" "}</span>
              <FlipWords
                words={["Marketing", "SEO", "Branding", "Growth", "Analytics"]}
                duration={3500}
                className="text-blue-600 dark:text-blue-400"
              />{" "}
              <span style={{ transform: "translateZ(30px)" }}>Services</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed transform-3d"
              style={{ transform: "translateZ(20px)" }}
            >
              Rimaltics is your trusted partner for SMBs. We build
              high-converting digital experiences that attract customers and
              drive real results.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-2 transform-3d"
              style={{ transform: "translateZ(25px)" }}
            >
              <Button
                variant="primary"
                size="lg"
                className="btn-3d group bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white depth-shadow-lg"
              >
                <FiSend className="inline-block mr-2" />
                Start Your Project
                <FiArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="btn-3d bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 hover:border-blue-700 dark:hover:border-blue-500 depth-shadow"
              >
                <FiMessageCircle className="inline-block mr-2" />
                WhatsApp Us
              </Button>
            </motion.div>

            {/* Trust Indicators - Compact */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              <div className="flex items-center gap-1.5">
                <FiCheck className="text-blue-400 flex-shrink-0" size={16} />
                <span className="text-xs text-gray-600">500+ Clients</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiAward className="text-purple-500 flex-shrink-0" size={16} />
                <span className="text-xs text-gray-600">25+ Years</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiZap className="text-orange-500 flex-shrink-0" size={16} />
                <span className="text-xs text-gray-600">7-Day Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiStar className="text-yellow-500 flex-shrink-0" size={16} />
                <span className="text-xs text-gray-600">SEO & AI</span>
              </div>
            </motion.div>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-2 pt-1"
            >
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className="text-yellow-500 fill-yellow-500"
                    size={14}
                  />
                ))}
              </div>
              <span className="text-gray-900 font-semibold text-sm">4.9</span>
              <span className="text-gray-600 text-sm">Trusted</span>
              <div className="flex items-center gap-1 ml-2">
                <FiUsers className="text-gray-500" size={14} />
                <span className="text-xs text-gray-600">500+ Clients</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Customer Searching Animation */}
          <div className="relative mt-12 lg:mt-0 transform-3d perspective-3d">
            {/* Search/Connection Visualization */}
            <div className="relative w-full h-[500px] lg:h-[600px] transform-3d">
              {/* Central Connection Hub */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 transform-3d"
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  whileHover={{ rotateY: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="card-3d w-24 h-24 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center depth-shadow-lg border-4 border-blue-400/30 dark:border-blue-300/30"
                  style={{ transform: "translateZ(50px)" }}
                >
                  <FiBriefcase className="text-white text-3xl" style={{ transform: "translateZ(20px)" }} />
                </motion.div>
                {/* Pulsing ring */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 border-2 border-blue-400 rounded-full"
                />
              </motion.div>

              {/* Customers Searching - Top Left */}
              <motion.div
                initial={{ opacity: 0, x: -30, rotateY: -30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute top-10 left-0 transform-3d"
                style={{ transform: "translateZ(30px)" }}
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotateX: [0, 5, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="card-3d bg-white dark:bg-gray-800 rounded-xl p-3 depth-shadow border border-gray-200/50 dark:border-gray-700/50"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center depth-shadow">
                      <FiUser className="text-white text-sm" />
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-1" />
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded w-12" />
                    </div>
                  </div>
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-xs font-medium"
                  >
                    <FiSearch size={12} />
                    <span>Searching...</span>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Customer - Top Right */}
              <motion.div
                initial={{ opacity: 0, x: 30, rotateY: 30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute top-16 right-0 transform-3d"
                style={{ transform: "translateZ(25px)" }}
              >
                <motion.div
                  animate={{
                    y: [0, 8, 0],
                    rotateX: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="card-3d bg-white dark:bg-gray-800 rounded-xl p-3 depth-shadow border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center depth-shadow">
                      <FiUser className="text-white text-sm" />
                    </div>
                    <div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-20 mb-1" />
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded w-14" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Customer - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, x: -30, rotateY: -30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute bottom-16 left-0 transform-3d"
                style={{ transform: "translateZ(20px)" }}
              >
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    rotateX: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="card-3d bg-white dark:bg-gray-800 rounded-xl p-3 depth-shadow border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center depth-shadow">
                      <FiUser className="text-white text-sm" />
                    </div>
                    <div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-18 mb-1" />
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded w-16" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Customer - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, x: 30, rotateY: 30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute bottom-10 right-0 transform-3d"
                style={{ transform: "translateZ(35px)" }}
              >
                <motion.div
                  animate={{
                    y: [0, 6, 0],
                    rotateX: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="card-3d bg-white dark:bg-gray-800 rounded-xl p-3 depth-shadow border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center depth-shadow">
                      <FiUser className="text-white text-sm" />
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-1" />
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded w-12" />
                    </div>
                  </div>
                  <motion.div
                    animate={{
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-xs font-medium"
                  >
                    <FiCheckCircle size={12} />
                    <span>Matched!</span>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Connection Lines - 3D */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40 dark:opacity-30" style={{ transform: "translateZ(-50px)" }}>
                <motion.line
                  x1="20%"
                  y1="15%"
                  x2="50%"
                  y2="50%"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
                />
                <motion.line
                  x1="80%"
                  y1="20%"
                  x2="50%"
                  y2="50%"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.9, duration: 1, ease: "easeInOut" }}
                />
                <motion.line
                  x1="20%"
                  y1="85%"
                  x2="50%"
                  y2="50%"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 1, ease: "easeInOut" }}
                />
                <motion.line
                  x1="80%"
                  y1="90%"
                  x2="50%"
                  y2="50%"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.1, duration: 1, ease: "easeInOut" }}
                />
              </svg>

              {/* Floating Search Icons - 3D */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotateZ: -180 }}
                  animate={{
                    opacity: [0, 0.5, 0],
                    scale: [0, 1, 0],
                    rotateZ: [0, 360, 0],
                    x: [
                      `${20 + i * 30}%`,
                      `${30 + i * 20}%`,
                      `${20 + i * 30}%`,
                    ],
                    y: [
                      `${30 + i * 20}%`,
                      `${20 + i * 25}%`,
                      `${30 + i * 20}%`,
                    ],
                    z: [0, 50, 0],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut",
                  }}
                  className="absolute transform-3d"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <FiSearch className="text-blue-500/40 dark:text-blue-400/40" size={20} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Tighter animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2.5 bg-gray-500 rounded-full mt-1.5"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
