import Image from "next/image";
import craftImageOne from "../../../../public/images/home/craft/craft1.jpg";
import craftImageTwo from "../../../../public/images/home/craft/craft2.jpg";
import craftImageThree from "../../../../public/images/home/craft/craftstoryimg.png";
import craftImageFour from "../../../../public/images/home/craft/craft4.jpg";
import styles from "./CraftStory.module.css";

const story = [
  {
    title: "The Vision",
    text: "From the first line to the final detail, we turn design concepts into thoughtfully crafted interiors.",
    image: craftImageOne,
    alt: "Interior concept and design planning",
  },
  {
    title: "The Craft",
    text: "Quality materials, precise measurements, and expert craftsmanship bring every element together.",
    image: craftImageTwo,
    alt: "Skilled craftsmanship shaping a custom interior",
  },
  {
    title: "The Transformation",
    text: "Watch your vision take shape as wireframes evolve into functional, beautifully finished spaces.",
    image: craftImageThree,
    alt: "A modular interior taking shape",
  },
  {
    title: "The Final Reveal",
    text: "Modular interiors that balance timeless aesthetics, intelligent functionality, and enduring quality.",
    image: craftImageFour,
    alt: "The completed modular interior",
  },
];

export default function CraftStory() {
  return (
    <section
      className={styles.section}
      aria-label="From vision to final reveal"
      data-craft-story
      data-header-theme="dark"
    >
      <div className={styles.mediaStage} aria-hidden="true">
        {story.map(({ image, alt, title }, index) => (
          <div className={styles.imageLayer} data-craft-image key={title}>
            <Image
              src={image}
              alt={alt}
              fill
              sizes="100vw"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
      <span className={styles.overlay} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copyStage}>
          {story.map(({ title, text }) => (
            <article
              className={styles.copyItem}
              data-craft-copy
              key={title}
            >
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
