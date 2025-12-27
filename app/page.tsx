import About from "./components/about";
import BlogsSection from "./components/BlogSection";
import ContactSection from "./components/ContactSection";
import { FeaturesSectionDemo } from "./components/FeaturesSectionDemo";
import Footer from "./components/footer";
import FounderSection from "./components/FounderSection";
import Hero from "./components/hero";
import Industries from "./components/industries";
import Navbar from "./components/navbar";
import TechCapabilities from "./components/TechCapabilities";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#201f1f] text-white">
      {/* Navbar fixed */}
      <Navbar />

      {/* Main content grows */}
      <main className="flex-1 pt-16">
        <Hero />
        <About />
        <FeaturesSectionDemo />
        <Industries />
        <TechCapabilities />
        <FounderSection />
        <BlogsSection />
        <ContactSection />
      </main>

      {/* Footer stays at bottom */}
      <Footer />
    </div>
  );
}
