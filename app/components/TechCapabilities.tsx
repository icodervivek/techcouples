"use client";

import { useState } from "react";
import {
  IconBrain,
  IconCode,
  IconServer,
  IconDeviceMobile,
  IconDatabase,
  IconCloud,
  IconSettings,
  IconNetwork,
  IconBrandXamarin,
  IconBrandAzure,
} from "@tabler/icons-react";


import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiDotnet,
  SiPhp,
  SiGo,
  SiAndroid,
  SiApple,
  SiFlutter,
  SiPwa,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiAmazondynamodb,
  SiAmazonrds,
  SiGooglecloud,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiGithubactions,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscAzure, VscAzureDevops } from "react-icons/vsc";
import { TbBrandXamarin } from "react-icons/tb";

const categories = [
  {
    key: "ai",
    label: "Artificial Intelligence",
    icon: <IconBrain />,
    items: [
      { name: "Machine Learning", icon: <IconBrain /> },
      { name: "Deep Learning", icon: <IconBrain /> },
      { name: "NLP", icon: <IconBrain /> },
      { name: "Computer Vision", icon: <IconBrain /> },
    ],
  },
  {
    key: "frontend",
    label: "Frontend Programming Languages",
    icon: <IconCode />,
    items: [
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss3 /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "React", icon: <SiReact /> },
      { name: "Angular", icon: <SiAngular /> },
      { name: "Vue.js", icon: <SiVuedotjs /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
    ],
  },
  {
    key: "backend",
    label: "Backend Programming Languages",
    icon: <IconServer />,
    items: [
      { name: ".NET", icon: <SiDotnet /> },
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <SiPython /> },
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "PHP", icon: <SiPhp /> },
      { name: "Go", icon: <SiGo /> },
    ],
  },
  {
    key: "mobile",
    label: "Mobile",
    icon: <IconDeviceMobile />,
    items: [
      { name: "Android", icon: <SiAndroid /> },
      { name: "iOS", icon: <SiApple /> },
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "React Native", icon: <SiReact /> },
      { name: "Xamarin", icon: <TbBrandXamarin /> },
      { name: "PWA", icon: <SiPwa /> },
    ],
  },
  {
    key: "data",
    label: "Databases / Data Storages",
    icon: <IconDatabase />,
    items: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Redis", icon: <SiRedis /> },
      { name: "DynamoDB", icon: <SiAmazondynamodb /> },
    ],
  },
  {
    key: "cloud",
    label: "Cloud DB, Warehouses & Storage",
    icon: <IconCloud />,
    items: [
      { name: "AWS RDS", icon: <SiAmazonrds /> },
      { name: "Azure SQL", icon: <VscAzureDevops /> },
      { name: "Google Cloud SQL", icon: <SiGooglecloud /> },
    ],
  },
  {
    key: "devops",
    label: "DevOps",
    icon: <IconSettings />,
    items: [
      { name: "Docker", icon: <SiDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "Terraform", icon: <SiTerraform /> },
      { name: "Ansible", icon: <SiAnsible /> },
      { name: "GitHub Actions", icon: <SiGithubactions /> },
    ],
  },
  {
    key: "architecture",
    label: "Architecture Designs & Patterns",
    icon: <IconNetwork />,
    items: [
      { name: "Microservices", icon: <IconNetwork /> },
      { name: "Cloud-Native Architecture", icon: <IconCloud /> },
      { name: "SOA", icon: <IconNetwork /> },
      { name: "Reactive Architecture", icon: <IconNetwork /> },
      { name: "3-Tier Architecture", icon: <IconNetwork /> },
    ],
  },
];

export default function TechCapabilities() {
  const [active, setActive] = useState(categories[0]);

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl text-center sm:text-4xl font-extrabold tracking-widest mb-10">
          Technology Powering Digital Transformation 
          <br />
          for{" "}
          <span className="text-blue-400">Our Clients</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] rounded-2xl overflow-hidden border border-white/10">
          
          {/* Sidebar */}
          <div className="bg-blue-600 p-4 max-h-[520px] overflow-y-auto">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActive(cat)}
                className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-lg text-left transition
                  ${active.key === cat.key ? "bg-white/20" : "hover:bg-white/10"}`}
              >
                {cat.icon}
                <span className="flex-1 text-sm font-medium">{cat.label}</span>
                {active.key === cat.key && <span>→</span>}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="bg-white p-6 text-black">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {active.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 p-4 rounded-xl bg-neutral-100 border hover:border-blue-500 transition"
                >
                  <div className="text-blue-600 text-xl">{item.icon}</div>
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
