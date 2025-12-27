"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";

export default function Hero() {
  return (
    <section className="relative w-full text-white overflow-hidden bg-gradient-to-b from-blue-950 via-[#201f1f] to-[#201f1f] group select-none tracking-widest">
      {/* Gradient Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-blue-500/60 rounded-full blur-[200px] opacity-0 group-hover:opacity-60 transition duration-500" />
        <div className="absolute -bottom-20 -left-20 w-[550px] h-[550px] bg-purple-500/50 rounded-full blur-[180px] opacity-0 group-hover:opacity-50 transition duration-500" />
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-20 sm:py-28 text-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs sm:text-sm mb-6"
        >
          <span>🚀 Building Enterprise-Ready Digital Solutions</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>

        {/* Heading */}
        <motion.div className="relative mx-4 my-4 flex flex-col items-center justify-center gap-4 text-center sm:mx-0 sm:mb-0 sm:flex-row">
          <LayoutTextFlip
            text="Welcome to "
            words={[
              "TechCouples",
              "Your Tech Partner",
              "Digital Innovation",
              "Scalable Solutions",
            ]}
          />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed px-2"
        >
          We help startups and enterprises design, build, and scale modern
          digital products. From mobile and web applications to cloud, AI, and
          DevOps solutions, TechCouples delivers technology that drives real
          business impact.
        </motion.p>

        {/* CTA Button */}
        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <Link
            href="#about"
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl 
               bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800
               text-white font-semibold shadow-lg 
               hover:shadow-blue-700/50 transition cursor-pointer"
          >
            Explore More
          </Link>

          {/* Down Arrow */}
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-blue-400 text-xl"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
