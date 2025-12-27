"use client";

import { JSX, useState } from "react";
import { motion } from "framer-motion";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import Footer from "../components/footer";
import Navbar from "../components/navbar";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export default function ContactSection(): JSX.Element {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) newErrors.name = "Full name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Contact number is required";
    } else if (!/^[0-9+\-\s]{8,15}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid contact number";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please describe your project briefly";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Form submitted:", form);

    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
  };

  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#201f1f] text-white">
      <Navbar />
      <main className="text-white flex-1 pt-16">
        <section className="relative py-24 text-white overflow-hidden">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-widest">
              Contact <span className="text-blue-400">Us</span>
            </h2>
          </motion.div>

          {/* Background Gradient */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-700/30 via-black to-blue-700/30" />

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-widest leading-tight">
                Our Technology Experts <br />
                Are <span className="text-blue-400">Change Catalysts</span>
              </h2>

              <p className="mt-6 text-neutral-300 text-sm sm:text-base leading-relaxed">
                Book a free consultation call with our experts and discover how
                scalable technology solutions can transform your business.
              </p>

              <div className="mt-10">
                <a
                  href="https://wa.me/919211621187"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl 
                         bg-green-500/10 border border-green-500/30 
                         hover:bg-green-500/20 transition"
                >
                  <IconBrandWhatsapp className="text-green-400" />
                  <span className="text-sm font-medium">
                    Message us on WhatsApp
                  </span>
                </a>
              </div>

              <div className="mt-10 text-sm text-neutral-400 space-y-2">
                <p>📍 Ontario, Canada</p>
                <p>📍 Delhi, India</p>
                <p>📞 +91-9211621187</p>
                <p>✉ gulkshay@techcouples.com</p>
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 sm:p-10"
            >
              <h3 className="text-2xl font-semibold tracking-wide mb-6">
                Drop Us a Message
              </h3>

              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-3 text-sm"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="Email ID*"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-3 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    placeholder="Contact Number*"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-3 text-sm"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={4}
                    placeholder="Describe your project / idea in brief"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-3 text-sm resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full mt-6 py-3 rounded-xl 
                         bg-gradient-to-r from-blue-600 to-indigo-700 
                         font-semibold hover:opacity-90 transition"
                >
                  Submit
                </button>

                <p className="text-xs text-neutral-500 text-center mt-2">
                  🔒 This site is protected by reCAPTCHA and Google Privacy
                  Policy & Terms apply.
                </p>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
