import Image from "next/image";
import automaticEdgeBanding from "../../../../public/images/about/advance-achinery/Automatic Edge Banding.png";
import precisionCncMachining from "../../../../public/images/about/advance-achinery/Precision CNC Machining.png";
import advancedEdgeFinishing from "../../../../public/images/about/advance-achinery/Advanced Edge Finishing.png";
import styles from "./AdvancedMachinery.module.css";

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
      "The Biesse Rover Multi Go delivers accurate routing, drilling, and intricate panel processing, ensuring precise dimensions, refined detailing, and consistent quality across customized modular furniture.",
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
];

export default function AdvancedMachinery() {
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
              At HiBlue we pair cutting-edge CNC routers, edge banders, and
              panel processing systems with master craftsmanship—delivering
              precision-engineered components with speed, flexibility, and
              lasting accuracy.
            </p>
          </div>
        </header>

        <div className={styles.grid}>
          {MACHINES.map((machine) => (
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
      </div>
    </section>
  );
}
