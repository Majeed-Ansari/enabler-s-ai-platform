"use client";

import { motion } from "framer-motion";
import { leaders } from "./leadershipData";
import LeaderCard from "./LeaderCard";

const LeadershipSection = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm mb-4">
            Leadership Network
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            The Minds Behind The Ecosystem
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            A multidisciplinary leadership network powering
            AI, compliance, finance, governance and global execution.
          </p>

        </motion.div>

        {/* Updated Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

          {leaders.map((leader, index) => (
            <LeaderCard
              key={index}
              name={leader.name}
              role={leader.role}
              image={leader.image}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default LeadershipSection;