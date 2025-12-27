"use client";

import { motion } from "framer-motion";
import {
  IconCreditCard,
  IconHeartbeat,
  IconBallFootball,
  IconSchool,
  IconBuildingBank,
  IconShoppingCart,
} from "@tabler/icons-react";
import { JSX } from "react";

type Industry = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

export default function Industries(): JSX.Element {
  const industries: Industry[] = [
    {
      title: "FinTech",
      desc: "Secure, scalable solutions for payments, wallets, and financial platforms.",
      icon: <IconCreditCard />,
    },
    {
      title: "Healthcare",
      desc: "Digital health solutions with compliance, data security, and performance in mind.",
      icon: <IconHeartbeat />,
    },
    {
      title: "Sports",
      desc: "Engaging platforms for sports management, analytics, and fan experiences.",
      icon: <IconBallFootball />,
    },
    {
      title: "Education",
      desc: "E-learning platforms, LMS systems, and digital education tools at scale.",
      icon: <IconSchool />,
    },
    {
      title: "Banking",
      desc: "Enterprise-grade banking software with reliability, compliance, and speed.",
      icon: <IconBuildingBank />,
    },
    {
      title: "E-Commerce",
      desc: "High-performance online stores and marketplaces built for growth.",
      icon: <IconShoppingCart />,
    },
  ];

  return (
    <section className="relative py-20 bg-[#0f0f0f] text-white overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[160px]" />
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-600/10 blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-widest">
            Industries We <span className="text-blue-400">Serve</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base">
            We deliver tailored digital solutions across industries, combining
            domain expertise with modern technology.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group relative p-6 rounded-xl bg-white/5 border border-white/10 
                         hover:border-blue-500/40 transition"
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 
                           bg-gradient-to-br from-blue-600/10 to-transparent rounded-xl pointer-events-none"
              />

              <div className="relative z-10">
                <div className="mb-4 text-blue-400">{item.icon}</div>
                <h3 className="text-lg font-semibold mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
