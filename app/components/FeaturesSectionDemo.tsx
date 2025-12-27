"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  IconBrain,
  IconBuildingSkyscraper,
  IconBulb,
  IconCloud,
  IconDeviceMobile,
  IconSettingsAutomation,
  IconShieldCheck,
  IconWorldWww,
} from "@tabler/icons-react";
import { JSX } from "react";

type FeatureItem = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

export function FeaturesSectionDemo(): JSX.Element {
  const features: FeatureItem[] = [
    {
      title: "App Development",
      description:
        "High-performance mobile applications for Android and iOS, designed for scalability, security, and seamless user experience.",
      icon: <IconDeviceMobile />,
    },
    {
      title: "Web Development",
      description:
        "Modern, responsive, and secure web applications built using the latest frontend and backend technologies.",
      icon: <IconWorldWww />,
    },
    {
      title: "Cloud Solutions",
      description:
        "Cloud-native architectures, migrations, and optimizations on AWS, Azure, and Google Cloud.",
      icon: <IconCloud />,
    },
    {
      title: "AI & ML Solutions",
      description:
        "Intelligent systems powered by machine learning, data analytics, and automation to drive smarter decisions.",
      icon: <IconBrain />,
    },
    {
      title: "Quality Assurance",
      description:
        "Manual and automated testing to ensure performance, reliability, and security across all platforms.",
      icon: <IconShieldCheck />,
    },
    {
      title: "DevOps & Security",
      description:
        "CI/CD pipelines, infrastructure automation, monitoring, and enterprise-grade security practices.",
      icon: <IconSettingsAutomation />,
    },
    {
      title: "Enterprise Solutions",
      description:
        "Scalable and robust software solutions tailored for complex business workflows and enterprise needs.",
      icon: <IconBuildingSkyscraper />,
    },
    {
      title: "Consulting & Strategy",
      description:
        "Technology consulting to help you plan, architect, and execute digital transformation initiatives.",
      icon: <IconBulb />,
    },
  ];

  return (
    <section className="relative py-16">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 mb-12 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold text-neutral-100 tracking-widest">
          Our <span className="text-blue-400">Services</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base">
          End-to-end technology solutions designed to help startups and
          enterprises build, scale, and innovate with confidence.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <MotionFeature
            key={feature.title}
            {...feature}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

type FeatureProps = FeatureItem & {
  index: number;
};

const MotionFeature = ({
  title,
  description,
  icon,
  index,
}: FeatureProps): JSX.Element => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
      )}

      <div className="mb-4 relative z-10 px-10 text-neutral-400">
        {icon}
      </div>

      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-100">
          {title}
        </span>
      </div>

      <p className="text-sm text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </motion.div>
  );
};
