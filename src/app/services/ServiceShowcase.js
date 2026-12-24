"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import architectImage from "../../../public/images/services/servic-howcase/Architect  Designer.png";
import furnitureImage from "../../../public/images/services/servic-howcase/Customized Furniture.webp";
import interiorImage from "../../../public/images/services/servic-howcase/Interior Execution.jpg";
import materialImage from "../../../public/images/services/servic-howcase/Material Finish.jpg";
import manufacturingImage from "../../../public/images/services/servic-howcase/Modular Manufacturing.jpg";
import deliveryImage from "../../../public/images/services/servic-howcase/Project Deliver.jpg";
import styles from "./ServiceShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Modular Manufacturing",
    titleLines: ["Modular Manufacturing"],
    description:
      "Turning design specifications into high-quality modular solutions through precision manufacturing and skilled craftsmanship.",
    image: manufacturingImage,
    alt: "Precision modular furniture manufacturing in a modern workshop",
  },
  {
    title: "Customized Furniture Solutions",
    titleLines: ["Customized Furniture", "Solutions"],
    description:
      "Manufacturing furniture tailored to project requirements, spatial needs, material preferences, and design specifications.",
    image: furnitureImage,
    alt: "Customized furniture created for a contemporary interior",
  },
  {
    title: "Interior Execution",
    titleLines: ["Interior Execution"],
    description:
      "Bringing architectural and interior designs to life with precise workmanship, attention to detail, and professional implementation.",
    image: interiorImage,
    alt: "Craftsperson completing detailed interior execution work",
  },
  {
    title: "Material & Finish Solutions",
    titleLines: ["Material & Finish", "Solutions"],
    description:
      "Working with carefully selected materials and finishes to achieve durability, functionality, and visual consistency.",
    image: materialImage,
    alt: "A curated selection of interior materials and finishes",
  },
  {
    title: "Architect & Designer Support",
    titleLines: ["Architect & Designer", "Support"],
    description:
      "Providing dependable backend support to architects and interior designers, ensuring their creative vision is executed as intended.",
    image: architectImage,
    alt: "Designer reviewing technical plans with a manufacturing specialist",
  },
  {
    title: "Project Delivery & Installation",
    titleLines: ["Project Delivery &", "Installation"],
    description:
      "Ensuring coordinated delivery and precise installation, with attention to quality throughout the execution process.",
    image: deliveryImage,
    alt: "Professional modular furniture delivery and installation",
  },
];

export default function ServiceShowcase() {
  const section = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray(
          "[data-service-panel]",
          section.current,
        );
        const images = gsap.utils.toArray(
          "[data-service-image]",
          section.current,
        );
        const copies = gsap.utils.toArray(
          "[data-service-copy]",
          section.current,
        );
        const transitionCount = panels.length - 1;

        gsap.set(panels, { zIndex: (index) => index + 1 });
        gsap.set(panels.slice(1), { clipPath: "inset(0 100% 0 0)" });
        gsap.set(copies.slice(1), { autoAlpha: 0, y: 64 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${window.innerHeight * transitionCount}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            snap: {
              snapTo: (progress) => {
                const position = progress * transitionCount;
                // An exact halfway stop stays with the preceding panel.
                return Math.ceil(position - 0.5) / transitionCount;
              },
              inertia: false,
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
      aria-label="Our services"
    >
      <div className={styles.stage}>
        {SERVICES.map((service, index) => (
          <article
            className={styles.panel}
            data-service-panel
            key={service.title}
          >
            <Image
              className={styles.image}
              data-service-image
              src={service.image}
              alt={service.alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              placeholder="blur"
            />
            <div className={styles.shade} aria-hidden="true" />
            <div className={styles.copy} data-service-copy>
              <h2>
                {service.titleLines.map((line) => (
                  <span className={styles.titleLine} key={line}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className={styles.description}>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
