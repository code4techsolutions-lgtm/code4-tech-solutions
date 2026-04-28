import Hero from "@/components/Hero";
import ServicesGallery from "@/components/ServicesGallery";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617]">
      <Hero />
      <ServicesGallery />
      <Testimonials />
      <Footer />
    </main>
  );
}
