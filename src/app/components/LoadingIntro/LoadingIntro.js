"use client";

import { useLayoutEffect, useRef } from "react";
import heroIntroVideo from "../../../../public/images/home2-scrub1.mp4";
import styles from "./LoadingIntro.module.css";

const letters = ["H", "I", "B", "L", "U", "E"];

export default function LoadingIntro() {
  const loader = useRef(null);
  const wordmark = useRef(null);
  const previewVideo = useRef(null);

  useLayoutEffect(() => {
    const root = loader.current;
    const mark = wordmark.current;
    const target =
      document.querySelector("#hero-title") ||
      document.querySelector("[data-hero-content]") ||
      document.querySelector("[data-hero-title]");
    const heroVideo = document.querySelector("[data-hero] video");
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
    let fontsReady = false;
    let pageLoaded = document.readyState === "complete";
    let previewReady = false;
    let heroVideoReady = !heroVideo || heroVideo.readyState >= 2;
    const startedAt = performance.now();
    const minimumDuration = reducedMotion ? 0 : 1450;
    const maxWaitDuration = 6000;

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
      const markFontSize = parseFloat(getComputedStyle(mark).fontSize);
      const targetFontSize = target
        ? parseFloat(getComputedStyle(target).fontSize)
        : NaN;
      const scale =
        Number.isFinite(markFontSize) &&
        Number.isFinite(targetFontSize) &&
        markFontSize > 0
          ? targetFontSize / markFontSize
          : 0.45;
      const sourceCenterX = sourceRect.left + sourceRect.width / 2;
      const sourceCenterY = sourceRect.top + sourceRect.height / 2;
      const scaledWidth = sourceRect.width * scale;
      const scaledHeight = sourceRect.height * scale;
      const targetCenterX = targetRect
        ? targetRect.left + scaledWidth / 2
        : window.innerWidth * 0.045 + scaledWidth / 2;
      const targetCenterY = targetRect
        ? targetRect.bottom - scaledHeight / 2
        : window.innerHeight * 0.82 - scaledHeight / 2;
      const dx = targetCenterX - sourceCenterX;
      const dy = targetCenterY - sourceCenterY;
      const destination = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scale})`;

      animate(
        root.querySelector(`.${styles.shutterLeft}`),
        [{ transform: "none" }, { transform: "translateX(-100%)" }],
        { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
      );
      animate(
        root.querySelector(`.${styles.shutterRight}`),
        [{ transform: "none" }, { transform: "translateX(100%)" }],
        { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
      );
      animate(
        mark,
        [
          { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
          { transform: destination, opacity: 0.9 },
        ],
        {
          duration: 950,
          delay: 250,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
      const fade = animate(root, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 450,
        delay: 950,
        easing: "cubic-bezier(0.45, 0, 0.55, 1)",
      });
      fade?.finished.then(removeLoader, removeLoader);
      window.setTimeout(removeLoader, 1550);
    };

    function skip() {
      if (finished) return;
      animations.forEach((animation) => animation.cancel());
      animate(root, [{ opacity: getComputedStyle(root).opacity }, { opacity: 0 }], {
        duration: 200,
      })?.finished.then(removeLoader, removeLoader);
    }

    const onWindowLoad = () => {
      pageLoaded = true;
    };
    const onPreviewReady = () => {
      previewReady = true;
    };
    const onHeroVideoReady = () => {
      heroVideoReady = true;
    };

    if (!pageLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const video = previewVideo.current;
    if (!video || video.readyState >= 2) {
      previewReady = true;
    } else {
      video.addEventListener("canplay", onPreviewReady, { once: true });
    }

    if (heroVideo && !heroVideoReady) {
      heroVideo.addEventListener("canplay", onHeroVideoReady, { once: true });
    }

    (document.fonts?.ready ?? Promise.resolve()).then(
      () => {
        fontsReady = true;
      },
      () => {
        fontsReady = true;
      },
    );

    if (!reducedMotion) {
      root.querySelectorAll(`.${styles.letter}`).forEach((letter, index) =>
        animate(
          letter,
          [
            { transform: "translateY(2.5rem)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          {
            duration: 420,
            delay: 120 + index * 95,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          },
        ),
      );
    }

    const waitForAssets = () => {
      const elapsed = performance.now() - startedAt;
      const allReady =
        fontsReady && pageLoaded && previewReady && heroVideoReady;

      if (elapsed >= minimumDuration && (allReady || elapsed >= maxWaitDuration)) {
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
      window.removeEventListener("load", onWindowLoad);
      video?.removeEventListener("canplay", onPreviewReady);
      heroVideo?.removeEventListener("canplay", onHeroVideoReady);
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
