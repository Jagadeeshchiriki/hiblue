import FinalCta from "@/app/components/FinalCta/FinalCta";
import Footer from "@/app/components/Footer/Footer";
import Hero from "@/app/components/Hero/Hero";
import Expertise from "@/app/components/Expertise/Expertise";
import Philosophy from "@/app/components/Philosophy/Philosophy";
import Services from "@/app/components/Services/Services";
import CraftStory from "@/app/components/CraftStory/CraftStory";
import Transformation from "@/app/components/Transformation/Transformation";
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
        <Expertise />
        <Philosophy />
        <Transformation />
        <Services />
        <CraftStory />
        <Reviews />
        <FinalCta />
        <Footer />
      </main>
    </ScrollAnimations>
  );
}
