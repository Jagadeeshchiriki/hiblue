import Image from "next/image";
import Link from "next/link";
import footerImage from "../../../../public/images/home/layout/hiblue-mark.webp";
import styles from "./Footer.module.css";

const corporateLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Contact", "/contact"],
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/hiblue_modulars/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".75" className={styles.iconFill} />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <>
        <path d="M21 12c0-2.2-.3-4.1-.7-5-.3-.7-.9-1.2-1.6-1.4C17.3 5.2 14.8 5 12 5s-5.3.2-6.7.6C4.6 5.8 4 6.3 3.7 7 3.3 7.9 3 9.8 3 12s.3 4.1.7 5c.3.7.9 1.2 1.6 1.4 1.4.4 3.9.6 6.7.6s5.3-.2 6.7-.6c.7-.2 1.3-.7 1.6-1.4.4-.9.7-2.8.7-5Z" />
        <path d="m10 9 5 3-5 3Z" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ravitejasreeghakolapu/",
    icon: (
      <g fill="currentColor" stroke="none">
        <circle cx="5" cy="5" r="2" />
        <path d="M3 9h4v12H3zM9 9h3.8v1.7A4.2 4.2 0 0 1 16.6 8.6C20 8.6 21 10.8 21 14v7h-4v-6.2c0-1.6-.3-2.8-1.9-2.8S13 13.3 13 14.8V21H9z" />
      </g>
    ),
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.layout}>
        <div className={styles.content}>
          <div className={styles.details}>
            <div className={styles.addressBlock}>
              <h2>Our Location</h2>
              <address>
                D.No. 7-90, Dasari Lingaiah Estate, Kodavali Street,
                <br />
                Opp. Decathlon, Near SRK College, Enikepadu,
                <br />
                Vijayawada – 521108.
              </address>
            </div>

            <div className={styles.contact}>
              <h2>Contact</h2>
              <a href="mailto:hibluemodular@gmail.com">
                hibluemodular@gmail.com
              </a>
              <a href="tel:+919121215403">+91 91212 15403</a>
            </div>
          </div>

          <div className={styles.brandLockup}>
            <div className={styles.brandImage}>
              <Image
                src={footerImage}
                alt="HI BLUE modular kitchen interior"
                fill
                sizes="(max-width: 700px) 45vw, 22vw"
              />
            </div>
            <Link className={styles.wordmark} href="/" aria-label="HI BLUE home">
              HI BLUE
            </Link>
          </div>

          <div className={styles.bottomBar}>
            <small>
              © 2026 HI BLUE MODULAR INDUSTRIES LLP. All rights reserved.
            </small>
            <div className={styles.socials} aria-label="Social media links">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <nav className={styles.navigation} aria-label="Footer navigation">
          {corporateLinks.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
