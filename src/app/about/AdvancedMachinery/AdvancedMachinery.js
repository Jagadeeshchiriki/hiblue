import styles from "./AdvancedMachinery.module.css";

const MACHINES = [
  {
    title: "Multi-Axis CNC Routing",
    description:
      "High-speed nested-base routing and vacuum suction tables deliver repeatable, burr-free contours across hardwood, veneered panels, and architectural composites.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/CNC_machine.jpg?width=1400",
    alt: "Industrial CNC woodworking router with vacuum suction fastening table",
    featured: true,
  },
  {
    title: "Precision Spindle Milling",
    description:
      "Computer-controlled milling heads execute intricate joinery, hardware boring, and beveled edge profiles with consistent repeatability.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/CNC_milling_machine.jpg?width=1200",
    alt: "Precision CNC milling spindle machining a component",
  },
  {
    title: "Modular Panel Processing",
    description:
      "Synchronized panel saws, edge banders, and calibration lines scale effortlessly from bespoke one-off interiors to full-building fit-outs.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/CNC_Machine_Facility.jpg?width=1200",
    alt: "Modern industrial CNC manufacturing and panel processing facility",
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
                <img
                  src={machine.image}
                  alt={machine.alt}
                  className={styles.image}
                  loading="lazy"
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
