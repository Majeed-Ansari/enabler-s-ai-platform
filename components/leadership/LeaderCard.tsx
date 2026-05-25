"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  name: string;
  role: string;
  image: string;
}

const LeaderCard = ({ name, role, image }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative group overflow-hidden rounded-3xl"
    >

      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 blur-2xl transition duration-500" />

      <div className="relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden">

        <div className="relative h-[350px] overflow-hidden">

          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition duration-700"
          />

        </div>

        <div className="p-6">

          <h3 className="text-2xl font-bold">
            {name}
          </h3>

          <p className="text-purple-400 mt-2">
            {role}
          </p>

          <button className="mt-6 text-sm text-gray-400 hover:text-white transition">
            View Profile →
          </button>

        </div>

      </div>

    </motion.div>
  );
};

export default LeaderCard;