"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: "url('/cosmic.png')", // <-- your background image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Optional dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center tracking-widest">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Image
            src="/logo.png" // your logo
            alt="TechCouples"
            width={100}
            height={100}
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-[0.3em]"
        >
          Tech Couples
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed tracking-normal"
        >
          Digital Solutions for Empowering Businesses
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="px-8 py-4 rounded-xl 
    bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800
    hover:from-blue-500 hover:via-blue-600 hover:to-indigo-700
    transition font-semibold shadow-lg shadow-blue-900/40"
          >
            Get a Free Quote
          </Link>

          <Link
            href="/our-clients"
            className="px-8 py-4 rounded-xl border border-white/30 hover:bg-white/10 transition font-semibold"
          >
            View Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
