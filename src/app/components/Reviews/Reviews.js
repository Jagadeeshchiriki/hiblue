import Image from "next/image";
import livingRoom from "../../../../public/images/home/services/interior_1.jpg";
import kitchen from "../../../../public/images/home/transformation/kitchen1.jpg";
import wardrobe from "../../../../public/images/home/reviews/Wardrobe.webp";
import bedroom from "../../../../public/images/home/reviews/06-project-bedroom.jpg";
import interior from "../../../../public/images/home/reviews/interior_units4.jpg";
import styles from "./Reviews.module.css";

const reviews = [
  {
    image: livingRoom,
    alt: "Completed contemporary living room",
  },
  {
    image: kitchen,
    alt: "Custom modular kitchen",
  },
  {
    image: wardrobe,
    alt: "Tailored wardrobe interior",
  },
  {
    image: bedroom,
    alt: "Finished bedroom interior",
  },
  {
    image: interior,
    alt: "Refined completed interior",
  },
];

export default function Reviews() {
  return (
    <section
      className={styles.section}
      aria-labelledby="reviews-title"
      data-reviews-motion
      data-header-theme="light"
    >
      <div className={styles.stage}>
        <div className={styles.titleContent}>
          <div className={styles.titleWrap}>
            <h2 id="reviews-title" className={styles.title}>
              Spaces shaped around real lives.
            </h2>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.pathFrame}>
            <svg
              className={styles.path}
              viewBox="0 0 1366 603"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                data-reviews-path
                d="M1115.94 0C1297.33 38.9693 1626.89 444.65 993.816 562.057C407.372 670.816 89.0772 533.413 0 436.157"
              />
            </svg>
          </div>

          <div className={styles.cardTrack}>
            {reviews.map(({ image, alt }) => (
              <figure className={styles.card} data-review-card key={image.src}>
                <div className={styles.imageWrap}>
                  <Image
                    className={styles.image}
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 600px) and (prefers-reduced-motion: reduce) calc(100vw - 2rem), (prefers-reduced-motion: reduce) calc(50vw - 1.5rem), (max-width: 991px) min(88vw, max(32vw, 18rem)), max(27vw, 17rem)"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
