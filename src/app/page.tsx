import { Navbar } from "@/components/Navbar";
import { AboutCatalyst } from "@/components/catalyst/AboutCatalyst";
import { MasterclassDetails } from "@/components/details/MasterclassDetails";
import { FaqSection } from "@/components/faq/FaqSection";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { SpeakerSection } from "@/components/speaker/SpeakerSection";
import { activeMasterclass } from "@/data/masterclass";

export default function MasterclassPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero masterclass={activeMasterclass} />
        <SpeakerSection masterclass={activeMasterclass} />
        <MasterclassDetails masterclass={activeMasterclass} />
        <AboutCatalyst />
        <ProjectsShowcase />
        <FaqSection masterclass={activeMasterclass} />
      </main>
      <Footer />
    </>
  );
}
