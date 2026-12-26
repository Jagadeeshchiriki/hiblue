import Footer from "@/app/components/Footer/Footer";
import Header from "@/app/components/Header/Header";
import ProductShowcase from "./ProductShowcase";
import styles from "./page.module.css";

export const metadata = {
  title: "Our products",
};

export default function ProductsPage() {
  return (
    <>
      <main className={styles.main}>
        <Header />
        <section className={`${styles.hero} ${styles.plainHero}`}>
          <div className={styles.content}>
            <h1>
              Made with purpose,
              <br />
              built for everyday life.
            </h1>
            <p>
              From modular kitchens to purpose-built interior fixtures, every
              HI BLUE product is manufactured with precision, functionality,
              and lasting quality in mind.
            </p>
          </div>
        </section>
        <ProductShowcase />
      </main>
      <Footer />
    </>
  );
}
