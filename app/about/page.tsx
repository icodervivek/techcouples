"use client";

import Link from "next/link";
import {
  IconTargetArrow,
  IconRocket,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconRobot,
  IconPlugConnected,
  IconPalette,
  IconChartLine,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import React from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

type VisionMissionBlock = {
  title: string;
  icon: React.ReactNode;
  color: string;
  items: string[];
};

type ServiceItem = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

export default function AboutPage() {
  const visionMission: VisionMissionBlock[] = [
    {
      title: "Our Vision",
      icon: <IconTargetArrow />,
      color: "text-blue-400",
      items: [
        "Make cutting-edge technology accessible to every growing business",
        "Be the go-to partner for digital transformation",
        "Ensure the success of every project we undertake",
      ],
    },
    {
      title: "Our Mission",
      icon: <IconRocket />,
      color: "text-purple-400",
      items: [
        "Ship user-focused products that solve real problems fast",
        "Automate repetitive work so teams focus on what matters",
        "Drive measurable growth through smarter digital experiences",
      ],
    },
  ];

  const services: ServiceItem[] = [
    {
      title: "Custom Web Development",
      desc: "Fast, scalable websites",
      icon: <IconDeviceDesktop />,
    },
    {
      title: "Mobile App Development",
      desc: "Apps users love",
      icon: <IconDeviceMobile />,
    },
    {
      title: "AI Automation",
      desc: "Save time & scale faster",
      icon: <IconRobot />,
    },
    {
      title: "AI Integration",
      desc: "AI into existing systems",
      icon: <IconPlugConnected />,
    },
    {
      title: "UI/UX Design",
      desc: "Design that works",
      icon: <IconPalette />,
    },
    {
      title: "Digital Marketing",
      desc: "Data-driven growth",
      icon: <IconChartLine />,
    },
  ];

  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#201f1f] text-white">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* ABOUT HERO */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="relative py-28 text-center overflow-hidden group my-10"
        >
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-blue-500/60 rounded-full blur-[200px] opacity-0 group-hover:opacity-60 transition duration-500" />
            <div className="absolute -bottom-20 -left-20 w-[550px] h-[550px] bg-purple-500/50 rounded-full blur-[180px] opacity-0 group-hover:opacity-50 transition duration-500" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-widest">
            About <span className="text-blue-400">TechCouples</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-neutral-300 text-sm sm:text-base">
            We help businesses turn ideas into scalable digital products through
            technology that actually works.
          </p>
        </motion.section>

        {/* VISION & MISSION */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className=" max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {visionMission.map((block) => (
            <motion.div
              key={block.title}
              variants={fadeUp}
              className="p-8 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className={`flex items-center gap-3 mb-4 ${block.color}`}>
                {block.icon}
                <h2 className="text-xl font-semibold tracking-wide">
                  {block.title}
                </h2>
              </div>

              <ul className="space-y-3 text-sm text-neutral-300 leading-relaxed">
                {block.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.section>

        {/* WHAT WE DO */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-20 max-w-7xl mx-auto px-6"
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-widest">
              What <span className="text-blue-400">We Do</span>
            </h2>
            <p className="mt-3 text-neutral-400 text-sm">
              Services that align with your business goals
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition"
              >
                <div className="text-blue-400 mb-4">{service.icon}</div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-neutral-300">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* CTA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-24 text-center relative overflow-hidden bg-[#212529]"
        >
          <div className="absolute inset-0 bg-black/20 -z-10" />

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-widest">
            Ready to Transform{" "}
            <span className="text-blue-400">Your Business?</span>
          </h2>

          <p className="mt-4 text-neutral-300 text-sm">
            Let’s build something amazing together.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 font-semibold"
            >
              Start Your Project
            </Link>

            <Link
              href="/our-work"
              className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 transition"
            >
              View Our Work
            </Link>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
