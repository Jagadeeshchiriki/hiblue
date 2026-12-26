"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import automaticEdgeBanding from "../../../../public/images/about/advance-achinery/Automatic Edge Banding.png";
import precisionCncMachining from "../../../../public/images/about/advance-achinery/Precision CNC Machining.jpg";
import drilling from "../../../../public/images/about/advance-achinery/Multi-Spindle Drilling.jpg";
import panel from "../../../../public/images/about/advance-achinery/Precision Panel Cutting.jpg";
import press from "../../../../public/images/about/advance-achinery/Pneumatic Frame Pressing.jpg";
import saw from "../../../../public/images/about/advance-achinery/Automated Beam Saw Cutting.jpg";
import advancedEdgeFinishing from "../../../../public/images/about/advance-achinery/Advanced Edge Finishing.png";
import styles from "./AdvancedMachinery.module.css";

gsap.registerPlugin(ScrollTrigger);

const MACHINES = [
  {
    title: "Automatic Edge Banding",
    description:
      "The Biesse Jade 340 delivers precise edge bonding, seamless finishes, and enhanced durability, ensuring consistent quality across every modular furniture component.",
    image: automaticEdgeBanding,
    alt: "Biesse Jade 340 automatic edge banding machine",
    featured: true,
  },
  {
    title: "Precision CNC Machining",
    description:
      "The Biesse Rover Multi Go delivers accurate routing, drilling, and intricate panel processing, ensuring precise dimensions, refined detailing, and consistent manufacturing quality.",
    image: precisionCncMachining,
    alt: "Biesse Rover Multi Go CNC machining center",
  },
  {
    title: "Advanced Edge Finishing",
    description:
      "The HOMAG edge banding machine delivers precise edge application, smooth finishing, and consistent bonding, ensuring superior aesthetics and lasting durability across modular furniture components.",
    image: advancedEdgeFinishing,
    alt: "HOMAG edge finishing machine",
  },
  {
    title: "Multi-Spindle Drilling",
    description:
      "The Biesse Drill GS delivers accurate multi-point drilling and consistent hole positioning, ensuring precise assembly and reliable fitting across modular furniture components.",
    image: drilling,
    alt: "Biesse Drill GS multi-spindle drilling machine",
  },
  {
    title: "Precision Panel Cutting",
    description:
      "The sliding table saw delivers accurate straight and angled cuts, ensuring clean edges, consistent dimensions, and efficient preparation of modular furniture panels.",
    image: panel,
    alt: "Sliding table saw for furniture panels",
  },
  {
    title: "Pneumatic Frame Pressing",
    description:
      "The pneumatic frame press provides controlled pressure and uniform clamping, ensuring accurate alignment, secure bonding, and structural stability across furniture assemblies.",
    image: press,
    alt: "Pneumatic furniture frame press",
  },
  {
    title: "Automated Beam Saw Cutting",
    description:
      "The automated beam saw delivers precise panel sizing and efficient sheet processing, ensuring consistent cutting accuracy, reduced material wastage, and improved production efficiency.",
    image: saw,
    alt: "Automated beam saw for sizing panels",
  },
];

export default function AdvancedMachinery() {
  const stage = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        desktop: "(min-width: 651px)",
        mobile: "(max-width: 650px)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        if (conditions.reduced) return;
        const grid = stage.current;
        const cards = Array.from(grid.children);
        const count = conditions.desktop ? 2 : 1;
        grid.classList.add(styles.stacked);
        if (grid.offsetHeight > window.innerHeight - 80) {
          grid.classList.remove(styles.stacked);
          return;
        }

        const steps = cards.length / count - 1;
        const timeline = gsap.timeline({ paused: true });
        cards.slice(count).forEach((card, index) => {
          const step = Math.floor(index / count);
          const delay = (index % count) * 0.12;
          timeline.fromTo(
            card,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.76, ease: "none" },
            step + 0.12 + delay,
          );
        });
        timeline.to({}, { duration: 0.12 }, steps - 0.12);

        ScrollTrigger.create({
          trigger: grid,
          start: "center center",
          end: () => `+=${window.innerHeight * steps}`,
          pin: true,
          animation: timeline,
          scrub: true,
          snap: {
            snapTo: 1 / steps,
            directional: false,
            inertia: false,
            delay: 0.1,
            duration: { min: 0.2, max: 0.45 },
            ease: "power2.out",
          },
        });
        return () => grid.classList.remove(styles.stacked);
      },
    );
    return () => media.revert();
  }, []);

  return (
    <section
      className={styles.section}
      aria-labelledby="machinery-heading"
      data-header-theme="light"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headerMain}>
            <h2 id="machinery-heading" className={styles.heading}>
              Advanced Machinery
            </h2>
            <p className={styles.lead}>
              At HI BLUE we pair cutting-edge CNC routers, edge banders, and
              panel processing systems with master craftsmanship—delivering
              precision-engineered components with speed, flexibility, and
              lasting accuracy.
            </p>
          </div>
        </header>

        {[MACHINES.slice(0, 1), MACHINES.slice(1)].map((group, index) => (
          <div
            className={styles.grid}
            key={group[0].title}
            ref={index === 1 ? stage : null}
          >
            {group.map((machine) => (
              <article
                key={machine.title}
                className={`${styles.card} ${
                  machine.featured ? styles.featuredCard : ""
                }`}
              >
                <figure className={styles.mediaWrap}>
                  <Image
                    src={machine.image}
                    alt={machine.alt}
                    className={styles.image}
                    fill
                    sizes={
                      machine.featured
                        ? "(max-width: 960px) 90vw, 55vw"
                        : "(max-width: 650px) 90vw, 45vw"
                    }
                  />
                </figure>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{machine.title}</h3>
                  <p className={styles.cardText}>{machine.description}</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
