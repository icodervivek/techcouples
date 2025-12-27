"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  IconBrain,
  IconBuildingSkyscraper,
  IconBulb,
  IconCloud,
  IconDeviceMobile,
  IconSettingsAutomation,
  IconShieldCheck,
  IconWorldWww,
  IconArrowRight,
} from "@tabler/icons-react";
import { JSX } from "react";
import Footer from "../components/footer";
import Navbar from "../components/navbar";

type Service = {
  title: string;
  description: string;
  longDesc: string;
  icon: React.ReactNode;
};

export default function OurServicesPage(): JSX.Element {
  const services: Service[] = [
    {
      title: "App Development",
      description: "High-performance mobile applications for Android and iOS.",
      longDesc:
        "We build secure, scalable, and user-friendly mobile apps using native and cross-platform technologies that deliver real business value.",
      icon: <IconDeviceMobile />,
    },
    {
      title: "Web Development",
      description: "Modern, responsive, and secure web applications.",
      longDesc:
        "From marketing websites to complex platforms, we engineer fast, SEO-friendly, and scalable web applications using modern frameworks.",
      icon: <IconWorldWww />,
    },
    {
      title: "Cloud Solutions",
      description: "Cloud-native architectures and optimizations.",
      longDesc:
        "We help businesses migrate, modernize, and optimize infrastructure on AWS, Azure, and Google Cloud with reliability and security.",
      icon: <IconCloud />,
    },
    {
      title: "AI & ML Solutions",
      description: "Intelligent systems powered by data and automation.",
      longDesc:
        "We design AI-driven systems that improve decision-making, automate workflows, and unlock insights using machine learning.",
      icon: <IconBrain />,
    },
    {
      title: "Quality Assurance",
      description: "Manual and automated testing across platforms.",
      longDesc:
        "Our QA processes ensure performance, reliability, and security so your product works flawlessly at scale.",
      icon: <IconShieldCheck />,
    },
    {
      title: "DevOps & Security",
      description: "CI/CD pipelines and enterprise-grade security.",
      longDesc:
        "We streamline deployments, automate infrastructure, and implement best-in-class security practices for modern systems.",
      icon: <IconSettingsAutomation />,
    },
    {
      title: "Enterprise Solutions",
      description: "Robust software for complex business workflows.",
      longDesc:
        "We build enterprise-grade platforms designed to scale with your organization and integrate seamlessly with existing systems.",
      icon: <IconBuildingSkyscraper />,
    },
    {
      title: "Consulting & Strategy",
      description: "Technology guidance from planning to execution.",
      longDesc:
        "Our experts help you choose the right architecture, tools, and roadmap to ensure long-term success.",
      icon: <IconBulb />,
    },
  ];

  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#201f1f] text-white">
      <Navbar />

      <main className="text-white flex-1 pt-16">
        {/* HERO */}
        <section className="relative py-32 text-center overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[#212529]" />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-widest"
          >
            Our <span className="text-blue-400">Services</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base"
          >
            End-to-end technology services designed to help businesses build,
            scale, and innovate with confidence.
          </motion.p>
        </section>

        {/* SERVICES GRID */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition group"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-blue-600/10 to-transparent rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="mb-4 text-blue-400">{service.icon}</div>

                  <h3 className="text-lg font-semibold mb-2 tracking-wide">
                    {service.title}
                  </h3>

                  <p className="text-sm text-neutral-300 mb-3">
                    {service.description}
                  </p>

                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    {service.longDesc}
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:underline"
                  >
                    Discuss this service <IconArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[#212529]" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold tracking-widest"
          >
            Ready to Build{" "}
            <span className="text-blue-400">Something Powerful?</span>
          </motion.h2>

          <p className="mt-4 text-neutral-300 text-sm">
            Let’s discuss your idea and turn it into a scalable digital product.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 font-semibold"
            >
              Start Your Project
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
