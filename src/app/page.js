import FinalCta from "@/app/components/FinalCta/FinalCta";
import Footer from "@/app/components/Footer/Footer";
import Hero from "@/app/components/Hero/Hero";
import Hero2 from "@/app/components/Hero2/Hero2";
import Expertise from "@/app/components/Expertise/Expertise";
import Materials from "@/app/components/Materials/Materials";
import Philosophy from "@/app/components/Philosophy/Philosophy";
import Process from "@/app/components/Process/Process";
import Projects from "@/app/components/Projects/Projects";
import Services from "@/app/components/Services/Services";
import CraftStory from "@/app/components/CraftStory/CraftStory";
import ImageDrift from "@/app/components/ImageDrift/ImageDrift";
import Transformation from "@/app/components/Transformation/Transformation";
import Trust from "@/app/components/Trust/Trust";
import ScrollAnimations from "@/app/components/ScrollAnimations/ScrollAnimations";
import Header from "@/app/components/Header/Header";
import LoadingIntro from "@/app/components/LoadingIntro/LoadingIntro";
import Reviews from "@/app/components/Reviews/Reviews";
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
