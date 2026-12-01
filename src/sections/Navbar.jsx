import React, { useEffect, useRef, useState } from "react";
import { socials } from "../constants";
import { Link } from "react-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./Navbar.css";

const Navbar = () => {
  const navRef = useRef(null);
  const linksRef = useRef([]);
  const contactRef = useRef(null);

  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);

  const tl = useRef(null);
  const iconTl = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [showBurger, setShowBurger] = useState(true);

  /* =========================
     MENU ANIMATION
  ========================= */

  useGSAP(() => {
    gsap.set(navRef.current, {
      xPercent: 100,
    });

    gsap.set(
      [...linksRef.current, contactRef.current],
      {
        autoAlpha: 0,
        x: -20,
      }
    );

    tl.current = gsap
      .timeline({ paused: true })

      .to(navRef.current, {
        xPercent: 0,
        duration: 0.7,
        ease: "power3.out",
      })

      .to(
        linksRef.current,
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.08,
          duration: 0.35,
          ease: "power2.out",
        },
        "<"
      )

      .to(
        contactRef.current,
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        "<+0.1"
      );

    /* =========================
       BURGER ICON ANIMATION
    ========================= */

    iconTl.current = gsap
      .timeline({ paused: true })

      .to(topLineRef.current, {
        rotate: 45,
        y: 3.3,
        duration: 0.3,
        ease: "power2.inOut",
      })

      .to(
        bottomLineRef.current,
        {
          rotate: -45,
          y: -3.3,
          duration: 0.3,
          ease: "power2.inOut",
        },
        "<"
      );
  }, []);

  /* =========================
     BURGER SHOW / HIDE
  ========================= */

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setShowBurger(true);
      } else if (currentScrollY > lastScrollY) {
        setShowBurger(false);
      } else if (currentScrollY < lastScrollY) {
        setShowBurger(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================
     TOGGLE MENU
  ========================= */

  const toggleMenu = () => {
    if (!tl.current || !iconTl.current) return;

    if (isOpen) {
      tl.current.reverse();
      iconTl.current.reverse();
      setIsOpen(false);
    } else {
      tl.current.play();
      iconTl.current.play();
      setIsOpen(true);
    }
  };

  /* =========================
     CLOSE MENU
  ========================= */

  const closeMenu = () => {
    if (!isOpen) return;

    tl.current?.reverse();
    iconTl.current?.reverse();

    setIsOpen(false);
  };

  return (
    <>
      {/* =========================
          NAVIGATION MENU
      ========================= */}

      <nav
        ref={navRef}
        className="navbar-panel"
        aria-label="Main navigation"
      >
        {/* MAIN NAVIGATION */}

        <div className="navbar-links">
          {["home", "services", "about", "work", "contact"].map(
            (section, index) => (
              <div
                key={section}
                ref={(el) => {
                  linksRef.current[index] = el;
                }}
                className="navbar-link-item"
              >
                <Link
                  to={section}
                  smooth={true}
                  offset={0}
                  duration={800}
                  className="navbar-link"
                  onClick={closeMenu}
                >
                  {section}
                </Link>
              </div>
            )
          )}
        </div>

        {/* =========================
            BOTTOM INFORMATION
        ========================= */}

        <div
          ref={contactRef}
          className="navbar-contact"
        >
          {/* EMAIL */}

          <div className="navbar-email">
            <p className="navbar-label">
              E-mail
            </p>

            <a
              href="mailto:radia@gmail.com"
              className="navbar-email-link"
            >
              radia@gmail.com
            </a>
          </div>

          {/* SOCIAL MEDIA */}

          <div className="navbar-socials">
            <p className="navbar-label">
              Social Media
            </p>

            <div className="navbar-social-links">
              {socials &&
                socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-social-link"
                  >
                    {social.name}
                  </a>
                ))}
            </div>
          </div>
        </div>
      </nav>

      {/* =========================
          BURGER BUTTON
      ========================= */}

      <button
        type="button"
        className="navbar-burger"
        onClick={toggleMenu}
        aria-label={
          isOpen
            ? "Close menu"
            : "Open menu"
        }
        aria-expanded={isOpen}
        style={{
          clipPath: showBurger
            ? "circle(50% at 50% 50%)"
            : "circle(1.3% at 50% 50%)",
        }}
      >
        <span
          ref={topLineRef}
          className="navbar-burger-line"
        />

        <span
          ref={bottomLineRef}
          className="navbar-burger-line"
        />
      </button>
    </>
  );
};

export default Navbar;