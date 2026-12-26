import Header from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import AboutIntro from "./AboutIntro/AboutIntro";
import OurStory from "./OurStory/OurStory";
import Founder from "./Founder/Founder";
import AdvancedMachinery from "./AdvancedMachinery/AdvancedMachinery";

export const metadata = {
  title: "About HI BLUE",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutIntro />
        <OurStory />
        <Founder />
        <AdvancedMachinery />
      </main>
      <Footer />
    </>
  );
}
