import type { Metadata } from "next";
import { JSX } from "react";

export const metadata: Metadata = {
  title: "About TechCouples | Digital Product & Technology Partner",
  description:
    "TechCouples is a technology-driven digital solutions company focused on building scalable, secure, and future-ready products. We combine strategy, design, and engineering to help businesses grow with confidence.",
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
