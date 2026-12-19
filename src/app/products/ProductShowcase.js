"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import entertainmentImage from "../../../public/images/products/Entertainment Units.jpg";
import furnitureImage from "../../../public/images/products/Modular Furniture.jpg";
import kitchenImage from "../../../public/images/products/Modular Kitchens.jpg";
import officeStorageImage from "../../../public/images/products/Office Storage.jpg";
import flushDoorImage from "../../../public/images/products/flush doors.png";
import shelvingImage from "../../../public/images/products/Storage  Shelving.jpg";
import storageImage from "../../../public/images/products/Storage  Shelving.png";
import wardrobeImage from "../../../public/images/products/Wardrobes Closets.jpg";
import styles from "../services/ServiceShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    title: "Modular Kitchens",
    titleLines: ["Modular Kitchens"],
    description:
      "Crafted for everyday functionality, with intelligent storage, seamless finishes, and precision-built cabinetry that complements modern living.",
    image: kitchenImage,
    alt: "Precision-built contemporary modular kitchen",
  },
  {
    title: "Wardrobes & Closets",
    titleLines: ["Wardrobes & Closets"],
    description:
      "Thoughtfully crafted wardrobe solutions that maximize storage, enhance organization, and blend effortlessly into interior spaces.",
    image: wardrobeImage,
    alt: "Customized wardrobe and closet storage",
  },
  {
    title: "Storage & Shelving Units",
    titleLines: ["Storage & Shelving", "Units"],
    description:
      "Practical storage solutions that make efficient use of space while maintaining a clean, organized, and refined appearance.",
    image: storageImage,
    alt: "Refined modular storage and shelving units",
  },
  {
    title: "Customized Modular Furniture",
    titleLines: ["Customized Modular", "Furniture"],
    description:
      "Purpose-built furniture manufactured to meet unique design specifications, functional requirements, and individual project needs.",
    image: furnitureImage,
    alt: "Purpose-built customized modular furniture",
  },
  {
    title: "TV & Entertainment Units",
    titleLines: ["TV & Entertainment", "Units"],
    description:
      "Seamlessly crafted entertainment units that combine elegant finishes, functional storage, and contemporary aesthetics.",
    image: entertainmentImage,
    alt: "Contemporary modular television and entertainment unit",
  },
  // {
  //   title: "Crockery & Display Units",
  //   titleLines: ["Crockery & Display", "Units"],
  //   description:
  //     "Beautifully finished cabinets that provide organized storage and sophisticated display solutions for dining and living spaces.",
  //   image: shelvingImage,
  //   alt: "Finished display cabinetry with organized shelving",
  // },
  {
    title: "Flush Doors",
    titleLines: ["Flush Doors"],
    description:
      "Sleek and durable flush doors featuring smooth surfaces, refined finishes, and clean lines, offering seamless integration with modern residential and commercial interiors.",
    image: flushDoorImage,
    alt: "Sleek flush doors in a modern residential setting",
  },
  {
    title: "Office Storage Solutions",
    titleLines: ["Office Storage", "Solutions"],
    description:
      "Professionally manufactured storage and cabinet systems that enhance workplace organization, functionality, and visual consistency.",
    image: officeStorageImage,
    alt: "Professional modular office storage system",
  },
  // {
  //   title: "Customized Interior Fixtures",
  //   titleLines: ["Customized Interior", "Fixtures"],
  //   description:
  //     "Precision-crafted interior fixtures and furniture components developed to complement architectural details and specific project requirements.",
  //   image: furnitureImage,
  //   alt: "Precision-crafted customized interior fixture",
  // },
];

export default function ProductShowcase() {
  const section = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray(
          "[data-product-panel]",
          section.current,
        );
        const images = gsap.utils.toArray(
          "[data-product-image]",
          section.current,
        );
        const copies = gsap.utils.toArray(
          "[data-product-copy]",
          section.current,
        );

        gsap.set(panels, { zIndex: (index) => index + 1 });
        gsap.set(panels.slice(1), { clipPath: "inset(0 100% 0 0)" });
        gsap.set(copies.slice(1), { autoAlpha: 0, y: 64 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${window.innerHeight * (PRODUCTS.length - 1)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            snap: {
              snapTo: 1 / (PRODUCTS.length - 1),
              duration: { min: 0.2, max: 0.6 },
              delay: 0.08,
              ease: "power2.inOut",
            },
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        panels.slice(1).forEach((panel, index) => {
          const panelIndex = index + 1;
          const position = index;

          timeline
            .to(
              copies[panelIndex - 1],
              {
                autoAlpha: 0,
                y: -36,
                duration: 0.22,
                ease: "power1.in",
              },
              position,
            )
            .to(
              panel,
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 1,
                ease: "none",
              },
              position,
            )
            .fromTo(
              images[panelIndex],
              { scale: 1.12 },
              { scale: 1, duration: 1, ease: "none" },
              position,
            )
            .to(
              copies[panelIndex],
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.4,
                ease: "power2.out",
              },
              position + 0.4,
            );
        });
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={section}
      className={styles.showcase}
      aria-label="Our products"
    >
      <div className={styles.stage}>
        {PRODUCTS.map((product, index) => (
          <article
            className={styles.panel}
            data-product-panel
            key={product.title}
          >
            <Image
              className={styles.image}
              data-product-image
              src={product.image}
              alt={product.alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              placeholder="blur"
            />
            <div className={styles.shade} aria-hidden="true" />
            <div className={styles.copy} data-product-copy>
              <h2>
                {product.titleLines.map((line) => (
                  <span className={styles.titleLine} key={line}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className={styles.description}>{product.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
