"use client";

import { motion } from "framer-motion";
import { companies } from "./ecosystemData";
import CompanyCard from "./CompanyCard";

const EcosystemSection = () => {
  return (
    <motion.section
      id="ecosystem"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="py-32 px-6"
    >

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Integrated Ecosystem
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            The Enabler-S Ecosystem
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            A unified ecosystem of AI, finance, compliance,
            trade, infrastructure, branding and global execution systems.
          </p>

        </div>

        {/* Updated Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

          {companies.map((company, index) => (

            <CompanyCard
              key={index}
              name={company.name}
              description={company.description}
              color={company.color}
            />

          ))}

        </div>

      </div>

    </motion.section>
  );
};

export default EcosystemSection;