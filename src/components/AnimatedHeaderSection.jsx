import React, { useRef } from "react";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./AnimatedHeaderSection.css";

const AnimatedHeaderSection = ({
  subTitle,
  title,
  text,
  textColor,
  withScrollTrigger = false,
}) => {
  const contextRef = useRef(null);
  const headerRef = useRef(null);

  const titleParts = title.split(" ");

 
  const colorClass =
    textColor === "text-white"
      ? "animated-header-white"
      : "animated-header-black";

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: withScrollTrigger
        ? {
            trigger: contextRef.current,
          }
        : undefined,
    });

    //animation koi theke ashbe mane oi jayga ta ,jekhane tittle boshbe
    
    tl.from(contextRef.current, {
      y: "50vh", //viewport er 50% niche theke ashbe
      duration: 1, //protita animation er tme 1 sec
      ease: "circ.out", //1st e drutho ashbe pore aste
    });

//title ar subtitle likha gula

    tl.from(
      headerRef.current,
      {
        opacity: 0,
        y: 200,
        duration: 1,
        ease: "circ.out",
      },
      "<+0.2"
    );
  }, []);

  return (
    <div
      ref={contextRef}
      className="animated-header-section"
    >
      <div className="animated-header-clip">
        <div
          ref={headerRef}
          className="animated-header-content"
        >
          <p
            className={`animated-header-subtitle ${colorClass}`}
          >
            {subTitle}
          </p>

          <div className="animated-header-title-wrapper">
            <h1
              className={`animated-header-title ${colorClass}`}
            >
              {titleParts.map((part, index) => (
                <span
                  key={index}
                  className="animated-header-title-part"
                >
                  {part}
                </span>
              ))}
            </h1>
          </div>
        </div>
      </div>

      <div
        className={`animated-header-bottom ${colorClass}`}
      >
        <div className="animated-header-line" />

        <div className="animated-header-text">
          <AnimatedTextLines
            text={text}
            className={`animated-header-description value-text-responsive ${colorClass}`}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHeaderSection; 