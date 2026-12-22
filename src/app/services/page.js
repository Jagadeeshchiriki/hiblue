import Footer from "@/app/components/Footer/Footer";
import Header from "@/app/components/Header/Header";
import ServiceShowcase from "./ServiceShowcase";
import styles from "./page.module.css";

export const metadata = {
  title: "Our services",
};

export default function ServicesPage() {
  return (
    <>
      <main className={styles.main}>
        <Header />
        <section className={`${styles.hero} ${styles.plainHero}`}>
          <div className={styles.content}>
            <h1>
              One vision,
              <br />
              thoughtfully delivered.
            </h1>
            <p>
              From early space planning to material selection and on-site
              execution, our service structure is designed to keep every
              decision connected.
            </p>
          </div>
        </section>
        <ServiceShowcase />
      </main>
      <Footer />
    </>
  );
}
