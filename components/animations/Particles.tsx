"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Particles = () => {

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const particles = Array.from({ length: 25 });

  return (
    <div className="absolute inset-0 overflow-hidden">

      {particles.map((_, index) => {

        const left = Math.random() * 100;
        const top = Math.random() * 100;

        return (
          <motion.div
            key={index}
            animate={{
              y: [0, -100, 0],
              x: [0, 30, 0],
              opacity: [0.2, 1, 0.2]
            }}
            transition={{
              duration: 10 + index,
              repeat: Infinity
            }}
            className="absolute w-2 h-2 bg-purple-400 rounded-full blur-[2px]"
            style={{
              left: `${left}%`,
              top: `${top}%`
            }}
          />
        );
      })}
    </div>
  );
};

export default Particles;