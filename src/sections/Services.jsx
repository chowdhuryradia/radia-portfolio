
import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { servicesData } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./Services.css";

const Services = () => {
  const text = `I build secure, high-performance full-stack apps
    with smooth UX to drive growth
    not headaches.`;

  const serviceRefs = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" });

  useGSAP(() => {
    serviceRefs.current.forEach((el) => {
      if (!el) return;
   //Scroll animation
      gsap.from(el, {
        y: 200,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        duration: 1,
        ease: "circ.out",
      });
    });
  }, []);

  return (
    <section id="services" className="services-section">
      <AnimatedHeaderSection
        subTitle="Behind the scene, Beyond the screen"
        title="Service"
        text={text}
        textColor="text-white"
        withScrollTrigger={true}
      />
    //Service card-এর position
      {servicesData.map((service, index) => (
        <div
          ref={(el) => (serviceRefs.current[index] = el)}
          key={index}
          className="service-card"
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${
                    (servicesData.length - index - 1) * 5
                  }rem`,
                }
              : { top: 0 }
          }
        >
          <div className="service-card-content">
            <div className="service-card-info">
              <h2 className="service-card-title">
                {service.title}
              </h2>

              <p className="service-card-description">
                {service.description}
              </p>

              <div className="service-items">
                {service.items.map((item, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h3 className="service-item-title">
                      <span className="service-item-number">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>

                      {item.title}
                    </h3>

                    {itemIndex < service.items.length - 1 && (
                      <div className="service-item-divider" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;