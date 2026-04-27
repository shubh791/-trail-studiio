import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import Collections  from "@/components/Collections";
import TryOnStudio  from "@/components/TryOnStudio";
import StudioSection from "@/components/StudioSection";
import WhyChooseUs  from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Footer       from "@/components/Footer";

export const metadata = {
  title: "Trail Studiio — Digital Fashion Atelier",
  description:
    "The premier digital atelier for modern designers and luxury brands. Preview collections virtually, experience AI-powered fittings.",
};

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Collections />
      <TryOnStudio />
      <StudioSection />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </main>
  );
}
