import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import "./AnimatedTextLines.css";

gsap.registerPlugin(ScrollTrigger);

export const AnimatedTextLines = ({ text, className }) => {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);

  const lines = text
    .split("\n")
    .filter((line) => line.trim() !== "");

  useGSAP(() => {
    if (lineRefs.current.length > 0) {
      gsap.from(lineRefs.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,  //ektar pore ekta line asha time maintain
        ease: "back.out", // line upore uthte ektu overshoot kore abar jaygay jabe
        scrollTrigger: {
          trigger: containerRef.current,
        
        },
      });
    }
  });

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          ref={(el) => (lineRefs.current[index] = el)}
          className="animated-text-line"
        >
          {line}
        </span>
      ))}
    </div>
  );
};