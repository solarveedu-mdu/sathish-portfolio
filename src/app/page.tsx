import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { LeadershipJourney } from "@/components/LeadershipJourney";
import { VisionMission } from "@/components/VisionMission";
import { CompanyProfile } from "@/components/CompanyProfile";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { Achievements } from "@/components/Achievements";
import { Philosophy } from "@/components/Philosophy";
import { Media } from "@/components/Media";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <LeadershipJourney />
        <VisionMission />
        <ServicesMarquee />
        <CompanyProfile />
        <Achievements />
        <Philosophy />
        <Media />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
