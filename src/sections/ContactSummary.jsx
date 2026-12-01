
import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ContactSummary.css";

gsap.registerPlugin(ScrollTrigger);

const ContactSummary = () => {
  const containerRef = useRef(null);

  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];

  const items2 = [
    "contact us",
    "contact us",
    "contact us",
    "contact us",
    "contact us",
  ];

  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="contact-summary"
    >
    <Marquee
  items={items}
  className="contact-summary-marquee"
/>

      <div className="contact-summary-text">
        <p>
          “ Let’s build a <br />
          <span className="contact-summary-normal">
            memorable
          </span>{" "}
          &{" "}
          <span className="contact-summary-italic">
            inspiring
          </span>{" "}
          <br />
          web application{" "}
          <span className="contact-summary-gold">
            together
          </span>{" "}
          “
        </p>
      </div>

   <Marquee
  items={items2}
  reverse={true}
  className="contact-summary-marquee"
  icon="material-symbols-light:square"
/>
    </section>
  );
};

export default ContactSummary;