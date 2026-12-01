
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";
import "./Contact.css";

const Contact = () => {
  const sectionRef = useRef(null);

  const text = `Got a question, thought, or project idea?
We'd love to hear from you and discuss it further!`;

  const items = [
    "Just imagine, I code",
    "Just imagine, I code",
    "Just imagine, I code",
    "Just imagine, I code",
    "Just imagine, I code",
  ];

  useGSAP(
    () => {
      gsap.from(".social-link", {
        y: 100,
        opacity: 0,
        delay: 0.5,
        duration: 1,
        stagger: 0.3,
        ease: "back.out",
        scrollTrigger: {
          trigger: ".social-link",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-section"
    >
      <div className="contact-main">
        <AnimatedHeaderSection
          subTitle="You Dream It, I Code It"
          title="Contact"
          text={text}
          textColor="text-white"
          withScrollTrigger={true}
        />

        <div className="contact-details">
          <div className="contact-list">

            {/* Email */}
            <div className="social-link">
              <h2 className="contact-heading">
                E-mail
              </h2>

              <div className="contact-divider" />

              <a
                href="mailto:radia@gmail.com"
                className="contact-value contact-email"
              >
                radia@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="social-link">
              <h2 className="contact-heading">
                Phone
              </h2>

              <div className="contact-divider" />

              <a
                href="tel:0170000000000"
                className="contact-value"
              >
                0170000000000
              </a>
            </div>

            {/* Social Media */}
            <div className="social-link">
              <h2 className="contact-heading">
                Social Media
              </h2>

              <div className="contact-divider" />

              <div className="contact-socials">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      <Marquee
        items={items}
        className="contact-marquee"
      />
    </section>
  );
};

export default Contact;