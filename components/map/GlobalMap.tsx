"use client";

import { motion } from "framer-motion";

const locations = [
  "UAE",
  "India",
  "Singapore",
  "UK",
  "USA",
  "Germany",
  "Saudi Arabia",
  "Canada",
];

const GlobalMap = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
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
            Global Presence
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            Operating Across Borders
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            Enabling enterprises, governments and institutions
            to execute globally with intelligence, governance and compliance.
          </p>

        </motion.div>

        {/* World Grid */}
        <div className="relative bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-2xl p-10 overflow-hidden">

          {/* Fake World Visual */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {locations.map((country, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-black/40 border border-white/10 rounded-2xl p-6 text-center"
              >

                <div className="w-4 h-4 bg-green-400 rounded-full mx-auto mb-4 animate-pulse" />

                <h3 className="text-xl font-semibold">
                  {country}
                </h3>

                <p className="text-gray-400 mt-2 text-sm">
                  Active Execution Layer
                </p>

              </motion.div>
            ))}

          </div>

          {/* Bottom Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {[
              { value: "42+", label: "Global Jurisdictions" },
              { value: "120+", label: "Compliance Systems" },
              { value: "24/7", label: "AI Monitoring" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-500/10 to-orange-500/10 border border-white/10 rounded-3xl p-8 text-center"
              >

                <h3 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                  {item.value}
                </h3>

                <p className="text-gray-400 mt-3">
                  {item.label}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default GlobalMap;