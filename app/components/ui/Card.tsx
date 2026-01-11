import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={
        hover
          ? {
              y: -12,
              rotateX: 5,
              rotateY: 2,
              scale: 1.02,
              z: 50,
            }
          : {}
      }
      className={`card-3d transform-3d bg-white dark:bg-gray-900 rounded-2xl depth-shadow p-6 border border-gray-200/50 dark:border-gray-700/50 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="transform-3d" style={{ transform: "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
