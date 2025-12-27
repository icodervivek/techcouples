"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { JSX } from "react";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import { PinContainer } from "@/components/ui/3d-pin";

type Client = {
  name: string;
  logo: string;
  desc: string;
  link: string;
};

export default function OurClientsPage(): JSX.Element {
  const clients: Client[] = [
    {
      name: "Sanmarc Leathers",
      logo: "/sanmarc.jpg",
      desc: "Premium leather apparel brand leveraging technology for digital growth.",
      link: "https://sanmarcleathers.com",
    },
    {
      name: "Sakshi Creations",
      logo: "/sakshi.jpg",
      desc: "Fashion and lifestyle brand with a strong design-driven identity.",
      link: "https://sakshicreations.com",
    },
    {
      name: "Golden Gate HR",
      logo: "/golden-gate.jpg",
      desc: "HR solutions company focused on talent acquisition and workforce growth.",
      link: "https://goldengatehr.com",
    },
    {
      name: "Zocial Life",
      logo: "/zocial.jpg",
      desc: "Social engagement platform building meaningful digital communities.",
      link: "https://zociallife.com",
    },
  ];

  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#201f1f] text-white overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* HERO */}
        <section className="relative pt-40 pb-32 text-center overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-widest"
          >
            Brands We <span className="text-blue-400">Work With</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base"
          >
            Trusted by forward-thinking brands across industries to deliver
            scalable, high-impact digital solutions.
          </motion.p>
        </section>

        {/* CLIENT GRID – PIN STYLE */}
        <section className="max-w-[90rem] mx-auto px-10 overflow-visible">
          <div
            className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-[repeat(auto-fit,minmax(22rem,1fr))]
gap-x-16
      gap-y-28
      place-items-center
    "
          >
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                {/* ✅ SPACING WRAPPER (THIS IS THE FIX) */}
                <div
                  className="
            w-[20rem]
            xl:w-[22rem]
            flex
            justify-center
          "
                >
                  <PinContainer
                    title={client.name}
                    href={client.link}
                    containerClassName="block"
                  >
                    <div className="flex flex-col p-5 tracking-tight text-slate-100/70 w-[18.5rem] h-[21rem]">
                      <h3 className="pb-2 font-bold text-base text-white">
                        {client.name}
                      </h3>

                      <p className="text-sm text-neutral-400 leading-relaxed">
                        {client.desc}
                      </p>

                      <div
                        className="relative flex flex-1 w-full rounded-xl mt-5
                           bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-purple-600/30
                           border border-white/10 overflow-hidden"
                      >
                        <Image
                          src={client.logo}
                          alt={client.name}
                          fill
                          className="object-contain p-6"
                        />
                      </div>
                    </div>
                  </PinContainer>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-28 text-center relative overflow-hidden bg-[#212529] my-10">
          <div className="absolute inset-0 -z-10" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold tracking-widest "
          >
            Want to Be Our{" "}
            <span className="text-blue-400">Next Success Story?</span>
          </motion.h2>

          <p className="mt-4 text-neutral-300 text-sm">
            Let’s collaborate and build something impactful together.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="/contact"
              className="inline-flex px-6 py-3 rounded-xl
                         bg-gradient-to-r from-blue-600 to-indigo-700
                         font-semibold hover:scale-[1.03]
                         transition-transform"
            >
              Start a Conversation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
