"use client";

import React, { JSX } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import Image from "next/image";

export default function Footer(): JSX.Element {
  return (
    <footer className="w-full tracking-widest bg-[#1a1a1a] text-gray-300 px-6 py-14 mt-20 border-t border-gray-800 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute -bottom-[120px] -left-[120px] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10"
      >
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Tech Couples"
              width={40}
              height={40}
              className="object-contain"
            />
            <h2 className="text-xl font-extrabold tracking-[0.25em] text-white">
              Tech Couples
            </h2>
          </div>

          <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-xs tracking-normal">
            Digital Solutions for Empowering Businesses.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-400 transition">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400 transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>App Development</li>
            <li>Web Development</li>
            <li>Cloud Solutions</li>
            <li>AI & ML Solutions</li>
            <li>DevOps & Security</li>
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-white mb-4">
            Connect With Us
          </h3>
          <div className="flex space-x-5 text-xl text-gray-400">
            <a
              href="https://www.github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaX />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 text-sm mt-12 relative z-10"
      >
        © {new Date().getFullYear()} TechCouples. All rights reserved.
      </motion.div>
    </footer>
  );
}
