"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import interiorImage from "../../../public/images/home/interior_1.jpg";
import styles from "./ContactExperience.module.css";

gsap.registerPlugin(ScrollTrigger);

const MAP_LINK = "https://maps.app.goo.gl/frQd3HbpocYnq3XP9";
const MAP_EMBED =
  "https://www.google.com/maps?q=16.5196923,80.701776&z=16&output=embed";

export default function ContactExperience() {
  const hero = useRef(null);
  const frame = useRef(null);
  const imageWindow = useRef(null);
  const title = useRef(null);
  const frameDetails = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          })
          .to(
            frame.current,
            {
              width: "100vw",
              height: "100svh",
              borderRadius: 0,
              backgroundColor: "rgba(242, 239, 231, 0)",
              ease: "none",
            },
            0,
          )
          .to(
            imageWindow.current,
            {
              width: "100%",
              height: "100%",
              ease: "none",
            },
            0,
          )
          .to(
            title.current,
            {
              color: "rgba(255,255,255,0)",
              webkitTextStrokeColor: "rgba(255,255,255,0.82)",
              scale: 1.04,
              ease: "none",
            },
            0.08,
          )
          .to(
            frameDetails.current,
            { autoAlpha: 0, duration: 0.28, ease: "power1.out" },
            0.08,
          );
      });
    }, hero);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Project enquiry from ${data.get("name") || "website visitor"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Phone: ${data.get("phone") || ""}`,
        `Project type: ${data.get("projectType") || ""}`,
        "",
        data.get("message") || "",
      ].join("\n"),
    );

    window.location.href = `mailto:hibluemodular@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section ref={hero} className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroStage}>
          <Image
            className={styles.heroBackdrop}
            src={interiorImage}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            placeholder="blur"
          />
          <div className={styles.backdropShade} aria-hidden="true" />

          <div ref={frame} className={styles.frame}>
            <div ref={frameDetails} className={styles.frameDetails}>
              <span>HI BLUE</span>
              <span>Let&apos;s begin</span>
              <span>Vijayawada</span>
            </div>
            <div ref={imageWindow} className={styles.imageWindow}>
              <Image
                src={interiorImage}
                alt="Refined interior crafted with natural materials and considered detailing"
                fill
                sizes="(max-width: 700px) 70vw, 38vw"
                loading="eager"
                placeholder="blur"
              />
            </div>
            <h1 ref={title} id="contact-title" className={styles.heroTitle}>
              Let&apos;s Talk
            </h1>
            <p className={styles.heroCaption}>Spaces begin with a conversation.</p>
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-labelledby="enquiry-title">
        <div className={styles.contactIntro}>
          <p className={styles.eyebrow}>Start a project</p>
          <h2 id="enquiry-title">Tell us about the space you have in mind.</h2>
          <p>
            Share your requirements, drawings, timeline, or simply an early
            idea. Our team will help you shape the next practical step.
          </p>
          <div className={styles.contactDetails}>
            <a href="mailto:hibluemodular@gmail.com">
              hibluemodular@gmail.com
            </a>
            <a href="tel:+919121215403">+91 91212 15403</a>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Email address</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Phone number</span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label>
            <span>Project type</span>
            <select name="projectType" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Modular manufacturing</option>
              <option>Customized furniture</option>
              <option>Interior execution</option>
              <option>Architect and designer support</option>
              <option>Delivery and installation</option>
            </select>
          </label>
          <label className={styles.messageField}>
            <span>Tell us about your project</span>
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit">
            <span>Prepare enquiry</span>
            <span aria-hidden="true">↗</span>
          </button>
        </form>
      </section>

      <section className={styles.location} aria-labelledby="location-title">
        <div className={styles.locationIntro}>
          <div>
            <p className={styles.eyebrow}>Visit HiBlue</p>
            <h2 id="location-title">Find our manufacturing studio.</h2>
          </div>
          <div>
            <address>
              D.No. 7-90, Dasari Lingaiah Estate, Kodavali Street,
              <br />
              Opp. Decathlon, Near SRK College, Enikepadu,
              <br />
              Vijayawada — 521108
            </address>
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              Open in Google Maps ↗
            </a>
          </div>
        </div>
        <div className={styles.mapFrame}>
          <iframe
            src={MAP_EMBED}
            title="Hi Blue Modular Industries LLP location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
