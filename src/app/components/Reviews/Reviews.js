import Image from "next/image";
import livingRoom from "../../../../public/images/home/interior_1.jpg";
import kitchen from "../../../../public/images/home/kitchen1.jpg";
import wardrobe from "../../../../public/images/home/Wardrobe.webp";
import bedroom from "../../../../public/images/home/06-project-bedroom.jpg";
import interior from "../../../../public/images/home/interior_units4.jpg";
import styles from "./Reviews.module.css";

const reviews = [
  {
    quote:
      "The entire journey felt considered, from the first sketch to the final installation.",
    author: "Residential client",
    image: livingRoom,
    alt: "Completed contemporary living room",
  },
  {
    quote:
      "Every detail was resolved with care, and the finished space works beautifully every day.",
    author: "Kitchen client",
    image: kitchen,
    alt: "Custom modular kitchen",
  },
  {
    quote:
      "The team translated our ideas into storage that feels effortless and completely integrated.",
    author: "Wardrobe client",
    image: wardrobe,
    alt: "Tailored wardrobe interior",
  },
  {
    quote:
      "Clear communication, precise execution, and a calm result that feels entirely our own.",
    author: "Homeowner",
    image: bedroom,
    alt: "Finished bedroom interior",
  },
  {
    quote:
      "What we imagined on paper became a space with warmth, purpose, and remarkable finish.",
    author: "Interior client",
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
            {reviews.map(({ quote, author, image, alt }) => (
              <figure className={styles.card} data-review-card key={quote}>
                <div className={styles.imageWrap}>
                  <Image
                    className={styles.image}
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 767px) 16rem, 22vw"
                  />
                  <span className={styles.shade} />
                  <figcaption className={styles.details} data-review-details>
                    <blockquote>“{quote}”</blockquote>
                    <p>{author}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
