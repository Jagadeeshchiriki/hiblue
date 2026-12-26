"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ContactExperience.module.css";
import contactImage from "../../../public/images/contact/contac-xperience/contact1.png";

gsap.registerPlugin(ScrollTrigger);

const MAP_LINK = "https://maps.app.goo.gl/frQd3HbpocYnq3XP9";
const MAP_EMBED =
  "https://www.google.com/maps?q=16.5196923,80.701776&z=16&output=embed";

export default function ContactExperience() {
  const hero = useRef(null);
  const frame = useRef(null);
  const imageWindow = useRef(null);
  const title = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero.current,
              start: "top top",
              end: () => `+=${window.innerHeight * 1.25}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.8,
              anticipatePin: 1,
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
              scale: 1.04,
              ease: "none",
            },
            0.08,
          );
      });
    }, hero);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const [status, setStatus] = useState("idle");
  const [emailError, setEmailError] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) {
        setStatus(response.status === 400 ? "invalid" : "error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section
        ref={hero}
        className={styles.hero}
        aria-labelledby="contact-title"
      >
        <div className={styles.heroStage}>
          <div ref={frame} className={styles.frame}>
            <div ref={imageWindow} className={styles.imageWindow}>
              <Image
                src={contactImage}
                alt="Refined interior crafted with natural materials and considered detailing"
                fill
                sizes="max(100vw, 177.78svh)"
                loading="eager"
                placeholder="blur"
              />
            </div>
            <h1 ref={title} id="contact-title" className={styles.heroTitle}>
              Let&apos;s Talk
            </h1>
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-labelledby="enquiry-title">
        <div className={styles.contactIntro}>
          <h2 id="enquiry-title">Tell us about the space you have in mind.</h2>
          <p>
            Share your requirements, drawings, timeline, or simply an early
            idea. Our team will help you shape the next practical step.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Email address</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              pattern=".+@.+[.].+"
              required
              aria-invalid={emailError}
              aria-describedby="email-error"
              onInvalid={() => setEmailError(true)}
              onBlur={(event) => {
                const field = event.currentTarget;
                setEmailError(Boolean(field.value) && !field.validity.valid);
              }}
              onChange={(event) => {
                if (event.currentTarget.validity.valid) setEmailError(false);
              }}
            />
            <small id="email-error" role="alert" className={styles.emailError}>
              {emailError && "Enter a valid email address, like name@example.com."}
            </small>
          </label>
          <label>
            <span>Phone number</span>
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              maxLength={10}
              pattern="[0-9]{10}"
              title="Enter exactly 10 digits"
              onInput={(event) => {
                const field = event.currentTarget;
                field.value = field.value.replace(/\D/g, "").slice(0, 10);
              }}
              onPaste={(event) => {
                event.preventDefault();
                const field = event.currentTarget;
                const digits = event.clipboardData.getData("text").replace(/\D/g, "");
                const available = 10 - field.value.length + field.selectionEnd - field.selectionStart;
                field.setRangeText(digits.slice(0, available), field.selectionStart, field.selectionEnd, "end");
              }}
            />
          </label>
          <label>
            <span>Project type</span>
            <input name="projectType" type="text" />
          </label>
          <label className={styles.messageField}>
            <span>Tell us about your project</span>
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit" disabled={status === "sending"}>
            <span>{status === "sending" ? "Sending…" : "Submit Enquiry"}</span>
            <span aria-hidden="true">↗</span>
          </button>
          <div role="status">
            {status === "sent" && "Thank you. Your enquiry was sent."}
            {status === "invalid" && "Please check your name, email, phone and message."}
            {status === "error" && "Couldn’t send your enquiry. Please email hibluemodular@gmail.com."}
          </div>
        </form>
      </section>

      <section className={styles.location} aria-labelledby="location-title">
        <div className={styles.locationIntro}>
          <div>
            <h2 id="location-title">Find our manufacturing studio here.</h2>
          </div>
          <div>
            <address>
              D.No. 7-90, Dasari Lingaiah Estate, Kodavali Street,
              <br />
              Opp. Decathlon, Near SRK College, Enikepadu,
              <br />
              Vijayawada — 521108
            </address>
            <div className={styles.contactDetails}>
              <a href="mailto:hibluemodular@gmail.com">
                hibluemodular@gmail.com
              </a>
              <a href="tel:+919121215403">+91 91212 15403</a>
            </div>
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              Open in Google Maps ↗
            </a>
          </div>
        </div>
        <div className={styles.mapFrame}>
          <iframe
            src={MAP_EMBED}
            title="HI BLUE MODULAR INDUSTRIES LLP location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
