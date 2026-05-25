"use client";

import Particles from "../animations/Particles";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-40">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_40%)]" />

      {/* Particles */}
      <Particles />

      {/* Floating Orb 1 */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />

      {/* Floating Orb 2 */}
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/20 rounded-full blur-[120px] animate-pulse" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 px-6"
      >
        <p className="uppercase tracking-[0.4em] text-sm text-purple-400 mb-6">
          Global Business Execution Ecosystem
        </p>

        {/* Responsive Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight max-w-6xl">
          The Future Of <br />
          Global Business Execution
        </h1>

        <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg">
          AI-powered ecosystem enabling governments,
          enterprises, institutions and startups to scale
          globally with intelligence, governance and execution.
        </p>

        {/* Hero Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">

          {/* Ecosystem Button */}
          <a
            href="#ecosystem"
            className="bg-gradient-to-r from-purple-600 to-orange-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            Explore Ecosystem
          </a>

          {/* AI Navigator Button */}
          <a
            href="#ai"
            className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition"
          >
            AI Compliance Navigator
          </a>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h3 className="text-4xl font-bold text-purple-400">
              25+
            </h3>

            <p className="text-gray-400 mt-2">
              Global Markets
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h3 className="text-4xl font-bold text-orange-400">
              100+
            </h3>

            <p className="text-gray-400 mt-2">
              Enterprise Clients
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h3 className="text-4xl font-bold text-pink-400">
              AI
            </h3>

            <p className="text-gray-400 mt-2">
              Compliance Systems
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h3 className="text-4xl font-bold text-cyan-400">
              24/7
            </h3>

            <p className="text-gray-400 mt-2">
              Global Execution
            </p>
          </div>

        </div>

      </motion.div>
    </section>
  );
};

export default Hero;