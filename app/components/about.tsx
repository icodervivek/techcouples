"use client";

import { motion } from "framer-motion";
import {
  IconCheck,
  IconRocket,
  IconUsers,
  IconTrendingUp,
  IconShieldCheck,
  IconLayersSelected,
} from "@tabler/icons-react";

export default function About() {
  const points = [
    {
      icon: <IconUsers />,
      text: "Experienced team of developers and designers",
    },
    {
      icon: <IconTrendingUp />,
      text: "Proven track record across multiple industries",
    },
    {
      icon: <IconRocket />,
      text: "Agile development with faster time-to-market",
    },
    {
      icon: <IconLayersSelected />,
      text: "End-to-end support from planning to deployment",
    },
    {
      icon: <IconShieldCheck />,
      text: "Latest technologies and industry best practices",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-20 bg-[#0f0f0f] text-white overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-100 h-100 bg-blue-600/10 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-87.5 h-87.5 bg-purple-600/10 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-widest">
            About <span className="text-blue-400">TechCouples</span>
          </h2>

          <p className="mt-6 text-neutral-300 leading-relaxed text-sm sm:text-base max-w-xl">
            TechCouples is your trusted technology partner for building powerful
            digital solutions. We believe technology should empower — not
            complicate. That’s why we focus on creating intuitive, scalable, and
            high-performance solutions that deliver real business impact.
          </p>

          <p className="mt-4 text-neutral-300 leading-relaxed text-sm sm:text-base max-w-xl">
            We don’t just build software. We build solutions that transform
            businesses and create lasting competitive advantages.
          </p>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition"
            >
              <div className="text-blue-400 mt-1">{point.icon}</div>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {point.text}
              </p>
            </motion.div>
          ))}

          {/* Highlight Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            className="sm:col-span-2 p-6 rounded-xl bg-linear-to-r from-blue-600/10 to-indigo-600/10 border border-blue-500/20"
          >
            <div className="flex items-center gap-3 mb-2">
              <IconCheck className="text-blue-400" />
              <h3 className="font-semibold tracking-wide">
                Built for Growth & Scale
              </h3>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              From startups to enterprises, we help teams modernize systems,
              improve efficiency, and accelerate innovation with confidence.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
