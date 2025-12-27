import type { Metadata } from "next";
import { JSX } from "react";

export const metadata: Metadata = {
  title: "Our Services | TechCouples",
  description:
    "We offer end-to-end technology services designed to help businesses build, scale, and optimize digital products. Our focus is on delivering secure, high-performance solutions that align with your business objectives.",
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
