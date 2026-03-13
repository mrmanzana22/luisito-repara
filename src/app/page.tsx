import Navbar from "@/components/Navbar";
import CircuitBackground from "@/components/CircuitBackground";
import IntroSection from "@/components/IntroSection";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import Courses from "@/components/Courses";
import LearningPath from "@/components/LearningPath";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CircuitBackground />
      <Navbar />
      <main className="relative z-10">
        <IntroSection />
        <Hero />
        <div className="section-divider" />
        <WhySection />
        <Courses />
        <div className="section-divider" />
        <LearningPath />
        <div className="section-divider" />
        <About />
        <Testimonials />
        <div className="section-divider" />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
