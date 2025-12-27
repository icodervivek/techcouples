import type { Metadata } from "next";
import { JSX } from "react";

export const metadata: Metadata = {
  title: "Our Clients | TechCouples",
  description:
    "We work with forward-thinking brands across industries to build scalable, reliable digital solutions. Our client partnerships are built on trust, collaboration, and a shared vision for long-term growth.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <>
      {children}
    </>
  );
}
