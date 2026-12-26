"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import logoMark from "../../../../public/images/home/layout/hiblue-mark.webp";
import entertainmentUnits from "../../../../public/images/products/Entertainment Units.jpg";
import officeStorage from "../../../../public/images/products/Office Storage.jpg";
import projectDelivery from "../../../../public/images/shared/header/Project Deliver.png";
import modularKitchens from "../../../../public/images/products/Modular Kitchens.jpg";
import contactPreview from "../../../../public/images/contact/contac-xperience/contact.png";
import styles from "./Header.module.css";

const links = [
  {
    label: "Home",
    href: "/",
    image: entertainmentUnits,
  },
  {
    label: "About",
    href: "/about",
    image: officeStorage,
  },
  {
    label: "Services",
    href: "/services",
    image: projectDelivery,
  },
  {
    label: "Products",
    href: "/products",
    image: modularKitchens,
  },
  {
    label: "Contact",
    href: "/contact",
    image: contactPreview,
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const menuId = useId();
  const menuPreview = useRef(null);

  const moveMenuPreview = (event) => {
    if (event.pointerType === "touch" || !menuPreview.current) return;

    menuPreview.current.style.setProperty(
      "--menu-image-x",
      `${event.clientX}px`,
    );
    menuPreview.current.style.setProperty(
      "--menu-image-y",
      `${event.clientY}px`,
    );
  };

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("site-menu-change", { detail: { open: true } }),
    );

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setActiveLink(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.dispatchEvent(
        new CustomEvent("site-menu-change", { detail: { open: false } }),
      );
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let frame = null;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const distance = currentScrollY - lastScrollY;

      setShowScrollToTop(currentScrollY > 500);

      if (!open) {
        if (currentScrollY <= 16 || distance < -6) {
          setHidden(false);
        } else if (distance > 6) {
          setHidden(true);
        }
      }

      if (Math.abs(distance) > 6 || currentScrollY <= 16) {
        lastScrollY = currentScrollY;
      }

      frame = null;
    };

    const onScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div
        className={`${styles.logoMark} ${hidden ? styles.hidden : ""}`}
        aria-hidden="true"
        data-site-logo
      >
        <Image
          src={logoMark}
          alt=""
          sizes="(max-width: 650px) 48px, 60px"
          preload
        />
      </div>
      <header
        className={`${styles.header} ${open ? styles.menuOpen : ""} ${
          hidden ? styles.hidden : ""
        }`}
        data-site-header
      >
        <Link
          className={styles.logo}
          href="/"
          aria-label="HI BLUE MODULAR INDUSTRIES LLP home"
        >
          <span className={styles.brandText}>
            <strong>
              <span>HI BLUE MODULAR</span>
              <span>INDUSTRIES LLP</span>
            </strong>
            <small>
              <span>DESIGN</span>
              <i aria-hidden="true" />
              <span>MANUFACTURE</span>
              <i aria-hidden="true" />
              <span>DELIVER</span>
            </small>
          </span>
        </Link>
        <button
          className={`${styles.menuButton} ${open ? styles.active : ""}`}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => {
            setHidden(false);
            if (open) setActiveLink(null);
            setOpen((value) => !value);
          }}
        >
          <span />
          <span />
        </button>
      </header>
      <button
        className={`${styles.scrollToTop} ${
          showScrollToTop && !open ? styles.scrollToTopVisible : ""
        }`}
        type="button"
        aria-label="Scroll to top"
        tabIndex={showScrollToTop && !open ? 0 : -1}
        onClick={scrollToTop}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" />
        </svg>
      </button>
      <div
        className={`${styles.overlay} ${open ? styles.open : ""}`}
        aria-hidden={!open}
        id={menuId}
        onPointerMove={moveMenuPreview}
      >
        <nav
          className={styles.nav}
          aria-label="Primary navigation"
          onPointerLeave={() => setActiveLink(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setActiveLink(null);
            }
          }}
        >
          {links.map(({ label, href }, index) => (
            <Link
              key={href}
              className={styles.navLink}
              href={href}
              tabIndex={open ? 0 : -1}
              onPointerEnter={() => setActiveLink(index)}
              onFocus={() => setActiveLink(index)}
              onClick={() => {
                setOpen(false);
                setActiveLink(null);
              }}
            >
              <span className={styles.navLabel}>{label}</span>
            </Link>
          ))}
        </nav>
        <div className={styles.menuPreview} ref={menuPreview} aria-hidden="true">
          {links.map(({ label, href, image }, index) => (
            <div
              className={`${styles.previewImage} ${
                activeLink === index ? styles.previewImageActive : ""
              }`}
              key={href}
            >
              <Image src={image} alt="" fill sizes="24rem" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
