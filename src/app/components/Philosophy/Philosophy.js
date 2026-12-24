import Image from "next/image";
import manufacturingImage from "../../../../public/images/home/philosophy/philosophy-manufacturing.jpg";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section
      className={styles.philosophySection}
      aria-labelledby="philosophy-title"
      data-philosophy
      data-header-theme="light"
    >
      <div className={styles.philosophyCopy} data-philosophy-copy>
        <h2 className={styles.philosophyHeading} id="philosophy-title">
          Engineered to Build
          <br />
          Crafted to Last
        </h2>
        <p className={styles.philosophyDescription}>
          From cutting and edge banding to assembly and finishing, our skilled
          team combines modern machinery and craftsmanship to turn client-provided
          designs into high-quality modular solutions.
        </p>
      </div>
      <div className={styles.philosophyImage} data-philosophy-image>
        <Image
          src={manufacturingImage}
          alt="Skilled craftspeople manufacturing modular furniture in a modern workshop"
          fill
          sizes="100vw"
          data-parallax
        />
      </div>
    </section>
  );
}
