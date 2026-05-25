"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/30 backdrop-blur-2xl"
    >

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

            <Image
                src="/logo.png"
                alt="Enabler-S"
                width={45}
                height={45}
                className="object-contain"
            />

            <div className="text-2xl font-bold tracking-wider bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                Enabler-S
            </div>

        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10 text-sm text-gray-300">

            <a href="/">Home</a>

            <a href="#ecosystem">
                Ecosystem
            </a>

            <a href="#ai">
                AI
            </a>

            <a href="#contact">
                Contact
            </a>

        </div>

        {/* Desktop Button */}
        <button className="hidden lg:block bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition duration-300">
          System Access
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (

        <div className="lg:hidden bg-black/95 border-t border-white/10 px-6 py-8 space-y-6 text-gray-300">

          <Link href="/">Home</Link><br />
          <Link href="/">Ecosystem</Link><br />
          <Link href="/">Solutions</Link><br />
          <Link href="/">Global</Link><br />
          <Link href="/">AI</Link><br />
          <Link href="/">Leadership</Link><br />

          <button className="mt-4 w-full bg-gradient-to-r from-purple-600 to-orange-500 py-4 rounded-full">
            System Access
          </button>

        </div>

      )}

    </motion.nav>
  );
};

export default Navbar;