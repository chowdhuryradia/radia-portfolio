
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import "./ServiceSummary.css";

gsap.registerPlugin(ScrollTrigger);

const ServiceSummary = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const animations = [
        { id: "#title-service-1", xPercent: 20 },
        { id: "#title-service-2", xPercent: -30 },
        { id: "#title-service-3", xPercent: 30 },
        { id: "#title-service-4", xPercent: -30 },
      ];

      animations.forEach(({ id, xPercent }) => {
        gsap.to(id, {
          xPercent,
          ease: "none",
          scrollTrigger: {
            trigger: id,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    },
    {
      scope: sectionRef,
      dependencies: [],
    }
  );

  return (
    <section
      ref={sectionRef}
      className="service-summary"
    >
      <div
        id="title-service-1"
        className="service-title service-title-1"
      >
        <p>Architecture</p>
      </div>

      <div
        id="title-service-2"
        className="service-title service-title-2"
      >
        <p className="service-emphasis">Development</p>

        <div className="service-divider" />

        <p>Deployment</p>
      </div>

      <div
        id="title-service-3"
        className="service-title service-title-3"
      >
        <p>APIs</p>

        <div className="service-divider" />

        <p className="service-italic">Frontends</p>

        <div className="service-divider" />

        <p>Scalability</p>
      </div>

      <div
        id="title-service-4"
        className="service-title service-title-4"
      >
        <p>Databases</p>
      </div>
    </section>
  );
};

export default ServiceSummary;