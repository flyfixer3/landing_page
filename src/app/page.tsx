import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ResultsVideos from "@/components/ResultsVideos";
import Benefits from "@/components/Benefits";
import ProcessSteps from "@/components/ProcessSteps";
import LocationsSection from "@/components/LocationsSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ResultsVideos />
        <Benefits />
        <ProcessSteps />
        <LocationsSection />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
