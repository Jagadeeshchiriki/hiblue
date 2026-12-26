import Image from "next/image";
import founderImage from "../../../../public/images/about/founder/philosophy-manufacturing.webp";
import machineryStyles from "../AdvancedMachinery/AdvancedMachinery.module.css";
import styles from "./Founder.module.css";

export default function Founder() {
  return (
    <section className={styles.founder} aria-labelledby="founder-heading">
      <div className={styles.intro}>
        <h2
          id="founder-heading"
          className={`${machineryStyles.heading} ${styles.founderHeading}`}
        >
          A vision shaped by quality.
        </h2>
      </div>

      <div className={styles.content}>
        <figure className={styles.portrait}>
          <Image
            className={styles.image}
            src={founderImage}
            alt="HiBlue team member crafting a modular panel in the workshop"
            fill
            loading="eager"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </figure>

        <div className={styles.message}>
          <span className={styles.quoteMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote
            className={`${styles.founderQuote}`}
          >
            HI BLUE began with a simple belief: every customer deserves a space
            that is thoughtfully made, precisely built, and created to last.
          </blockquote>
          <div className={styles.copy}>
            <p>
              Since 2017, that belief has guided us from the first conversation
              to the final installation. We bring customer ideas to life through
              careful planning, reliable manufacturing, and uncompromising
              attention to detail.
            </p>
            <p>
              As we grow, our purpose remains unchanged: to build modular
              solutions that earn trust through quality, consistency, and honest
              workmanship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
