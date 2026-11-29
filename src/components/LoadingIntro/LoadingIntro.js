"use client";

import { useLayoutEffect, useRef } from "react";
import heroIntroVideo from "../../../public/images/home2-scrub1.mp4";
import styles from "./LoadingIntro.module.css";

const letters = ["H", "I", "B", "L", "U", "E"];

export default function LoadingIntro() {
  const loader = useRef(null);
  const wordmark = useRef(null);
  const previewVideo = useRef(null);

  useLayoutEffect(() => {
    const root = loader.current;
    const mark = wordmark.current;
    const target = document.querySelector("[data-hero-title]");
    const page = document.querySelector("main");
    const header = document.querySelector("[data-site-header]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animations = [];
    const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"];
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    let frame = 0;
    let finished = false;
    let exiting = false;
    let readyCount = 0;
    const startedAt = performance.now();
    const minimumDuration = reducedMotion ? 0 : 1150;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (page) page.inert = true;
    if (header) header.inert = true;

    const animate = (element, keyframes, options) => {
      if (!element) return null;
      const animation = element.animate(keyframes, {
        fill: "both",
        easing: "cubic-bezier(.45, 0, .55, 1)",
        ...options,
      });
      animations.push(animation);
      return animation;
    };

    const restorePage = () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (page) page.inert = false;
      if (header) header.inert = false;
      window.dispatchEvent(new CustomEvent("hiblue:loader-complete"));
    };

    const removeLoader = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      skipEvents.forEach((eventName) =>
        window.removeEventListener(eventName, skip, true),
      );
      restorePage();
      root.style.display = "none";
    };

    const finishSequence = () => {
      if (exiting || finished) return;
      exiting = true;

      if (reducedMotion) {
        animate(root, [{ opacity: 1 }, { opacity: 0 }], { duration: 160 })
          ?.finished.then(removeLoader, removeLoader);
        return;
      }

      const sourceRect = mark.getBoundingClientRect();
      const targetRect = target?.getBoundingClientRect();
      const destination = targetRect
        ? `translate(calc(-50% + ${
            targetRect.left - sourceRect.left
          }px), calc(-50% + ${
            targetRect.top - sourceRect.top
          }px)) scale(${targetRect.width / sourceRect.width})`
        : "scale(.42)";

      animate(
        root.querySelector(`.${styles.shutterLeft}`),
        [{ transform: "none" }, { transform: "translateX(-100%)" }],
        { duration: 550 },
      );
      animate(
        root.querySelector(`.${styles.shutterRight}`),
        [{ transform: "none" }, { transform: "translateX(100%)" }],
        { duration: 550 },
      );
      animate(mark, [{ transform: "translate(-50%, -50%)" }, { transform: destination }], {
        duration: 600,
        delay: 450,
        easing: "cubic-bezier(.65, 0, .35, 1)",
      });
      const fade = animate(root, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 300,
        delay: 1050,
      });
      fade?.finished.then(removeLoader, removeLoader);
      window.setTimeout(removeLoader, 1450);
    };

    function skip() {
      if (finished) return;
      animations.forEach((animation) => animation.cancel());
      animate(root, [{ opacity: getComputedStyle(root).opacity }, { opacity: 0 }], {
        duration: 200,
      })?.finished.then(removeLoader, removeLoader);
    }

    const markReady = () => {
      readyCount += 1;
    };

    const video = previewVideo.current;
    if (video?.readyState >= 2) {
      markReady();
    } else {
      video?.addEventListener("canplay", markReady, { once: true });
      window.setTimeout(markReady, 3500);
    }
    (document.fonts?.ready ?? Promise.resolve()).then(markReady, markReady);

    if (!reducedMotion) {
      root.querySelectorAll(`.${styles.letter}`).forEach((letter, index) =>
        animate(
          letter,
          [
            { transform: "translateY(2.5rem)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: 320, delay: 100 + index * 90 },
        ),
      );
    }

    const waitForAssets = () => {
      const elapsed = performance.now() - startedAt;

      if (elapsed >= minimumDuration && (readyCount >= 2 || elapsed > 4000)) {
        finishSequence();
        return;
      }
      frame = requestAnimationFrame(waitForAssets);
    };

    skipEvents.forEach((eventName) =>
      window.addEventListener(eventName, skip, { capture: true, passive: true }),
    );
    frame = requestAnimationFrame(waitForAssets);

    return () => {
      cancelAnimationFrame(frame);
      video?.removeEventListener("canplay", markReady);
      skipEvents.forEach((eventName) =>
        window.removeEventListener(eventName, skip, true),
      );
      if (!finished) restorePage();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div className={styles.loader} ref={loader} aria-hidden="true">
      <div className={styles.preview}>
        <video ref={previewVideo} autoPlay loop muted playsInline preload="auto">
          <source src={heroIntroVideo} type="video/mp4" />
        </video>
        <i />
      </div>
      <div className={`${styles.shutter} ${styles.shutterLeft}`} />
      <div className={`${styles.shutter} ${styles.shutterRight}`} />

      <div className={styles.wordmark} ref={wordmark}>
        {letters.map((letter, index) => (
          <span
            className={`${styles.letter} ${index === 1 ? styles.letterGap : ""}`}
            key={`${letter}-${index}`}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}
