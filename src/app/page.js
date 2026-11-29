import FinalCta from "@/components/FinalCta/FinalCta";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import Hero2 from "@/components/Hero2/Hero2";
import Expertise from "@/components/Expertise/Expertise";
import Materials from "@/components/Materials/Materials";
import Philosophy from "@/components/Philosophy/Philosophy";
import Process from "@/components/Process/Process";
import Projects from "@/components/Projects/Projects";
import Services from "@/components/Services/Services";
import CraftStory from "@/components/CraftStory/CraftStory";
import ImageDrift from "@/components/ImageDrift/ImageDrift";
import Transformation from "@/components/Transformation/Transformation";
import Trust from "@/components/Trust/Trust";
import ScrollAnimations from "@/components/ScrollAnimations/ScrollAnimations";
import Header from "@/components/Header/Header";
import LoadingIntro from "@/components/LoadingIntro/LoadingIntro";
import Reviews from "@/components/Reviews/Reviews";
import styles from "./page.module.css";

export default function Home() {
  return (
    <ScrollAnimations>
      <LoadingIntro />
      <Header />
      <main className={styles.homePage}>
        <Hero />
        {/* <Hero2 /> */}
        <Expertise />
        <Philosophy />
        <Transformation />
        <Services />
        <CraftStory />
        <Reviews />
        {/* <Materials />  */}
        {/* <ImageDrift /> */}
        {/* <Projects /> */}
        <FinalCta />
        <Footer />
      </main>
    </ScrollAnimations>
  );
}
