"use client";

import { motion } from "framer-motion";

interface Props {
  name: string;
  description: string;
  color: string;
}

const CompanyCard = ({ name, description, color }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className="relative group overflow-hidden rounded-3xl"
    >

      {/* Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${color} opacity-20 blur-2xl group-hover:opacity-40 transition duration-500`}
      />

      {/* Card */}
      <div
        className="
          relative
          bg-white/5
          border
          border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-8
          h-full
          hover:border-purple-500/30
          transition
          duration-500
          group-hover:shadow-[0_0_60px_rgba(168,85,247,0.3)]
        "
      >

        {/* Animated Dot */}
        <div className="w-3 h-3 rounded-full bg-green-400 mb-6 animate-pulse" />

        <h3 className="text-2xl font-bold mb-4">
          {name}
        </h3>

        <p className="text-gray-400 leading-relaxed min-h-[80px]">
          {description}
        </p>

        <button className="mt-8 text-sm font-medium text-purple-400 group-hover:translate-x-2 transition duration-300">
          Explore Ecosystem →
        </button>

      </div>
    </motion.div>
  );
};

export default CompanyCard;