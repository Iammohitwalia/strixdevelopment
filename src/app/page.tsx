import AiSection from "@/components/AiSection";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Team from "@/components/Team";
import TechMarquee from "@/components/TechMarquee";
import TechStack from "@/components/TechStack";
import Why from "@/components/Why";
import Work from "@/components/Work";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="flow-root">
      <Header />
      <main>
        <Hero />
        <TechMarquee />
        <Services />
        <Process />
        <AiSection />
        <TechStack />
        <Why />
        <Team />
        <Work />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
