"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IconQuote, IconUserStar } from "@tabler/icons-react";
import { JSX } from "react";

export default function FounderSection(): JSX.Element {
  return (
    <section className="relative py-20 text-white overflow-hidden p-20">
      {/* Background Glows */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-blue-600/10 blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-purple-600/10 blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="lg:order-1"
        >
          <div className="flex items-center gap-2 text-blue-400 mb-3">
            <IconUserStar size={20} />
            <span className="text-sm tracking-widest uppercase">
              Our Visionary Leader
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-widest mb-2">
            Mr. Gulkshay Bhalla
          </h2>

          <p className="text-sm text-neutral-400 mb-6">
            Founder & Project Delivery Head, TechCouples
          </p>

          <div className="relative">
            <IconQuote className="absolute -left-6 -top-4 text-blue-500/20 w-10 h-10" />

            <p className="text-neutral-300 leading-relaxed text-sm sm:text-base max-w-xl">
              Having built and delivered a wide range of full-stack solutions,
              Mr. Gulkshay Bhalla founded TechCouples with a clear purpose — to
              bridge the gap between business technology and practical needs
              through innovative app development, scalable tech services, and
              high-performance web development solutions.
            </p>

            <p className="mt-4 text-neutral-300 leading-relaxed text-sm sm:text-base max-w-xl">
              Over the years, he has successfully led and delivered numerous IT
              projects across diverse sectors including e-commerce, healthcare,
              education, logistics, and enterprise automation.
            </p>
          </div>

          <div className="mt-6">
            <span className="inline-block text-sm font-medium text-neutral-200">
              Co-Founder, TechCouples
            </span>
          </div>
        </motion.div>

        {/* Right: Founder Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex justify-center lg:justify-end lg:order-2"
        >
          <div className="relative w-[260px] h-[320px] sm:w-[300px] sm:h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <Image
              src="/gulkshay.jpg"
              alt="Mr. Gulkshay Bhalla"
              fill
              className="object-cover grayscale hover:grayscale-0 transition duration-500"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
