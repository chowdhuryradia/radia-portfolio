import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { projects } from "../constants";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Works.css";

const Works = () => {
  const overlayRefs = useRef([]); //প্রতিটি project card-এর overlay element-গুলো array-তে রাখে।
  const previewRef = useRef(null); //mouse-following floating preview element-কে target করে।

  const [currentIndex, setCurrentIndex] = useState(null); //বর্তমানে কোন project hover হয়েছে তার index রাখে।

  const text = `Featured projects that have been meticulously
    crafted with passion to drive
    results and impact.`;

  const mouse = useRef({ x: 0, y: 0 }); //mouse-এর বর্তমান X ও Y position রাখে।
  const moveX = useRef(null);
  const moveY = useRef(null);

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      ease: "power3.out",
    });

    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      ease: "power3.out",
    });
//Scroll animation — project cards
    gsap.from("#project", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: "#project",
      },
    });
  }, []);

  const handleMouseEnter = (index) => {
    if (window.innerWidth < 768) return; //screen 768px-এর কম হলে desktop hover animation চালায় না।

    setCurrentIndex(index);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);

    gsap.fromTo(
      el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        //Hover animation-এর duration
        duration: 0.15,
        ease: "power2.out",
      }
    );

    gsap.to(previewRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    if (window.innerWidth < 768) return;

    setCurrentIndex(null);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);

    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;

    mouse.current.x = e.clientX + 24;
    mouse.current.y = e.clientY + 24;
    moveX.current?.(mouse.current.x);
    moveY.current?.(mouse.current.y);
  };

  return (
    <section id="work" className="works-section">
      <AnimatedHeaderSection
        subTitle="Logic meets Aesthetics, Seamlessly"
        title="Works"
        text={text}
        textColor="text-black"
        withScrollTrigger={true}
      />

      <div
        className="works-list"
        onMouseMove={handleMouseMove}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            id="project"
            className="project-card"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            {/* Hover Overlay */}
            <div
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              className="project-overlay"
            />

            {/* Project Title */}
            <div className="project-heading">
              <h2 className="project-name">
                {project.name}
              </h2>

              <Icon
                icon="lucide:arrow-up-right"
                className="project-arrow"
              />
            </div>

            {/* Divider */}
            <div className="project-divider" />

            {/* Framework Names */}
            <div className="project-frameworks">
              {project.frameworks.map((framework) => (
                <p
                  key={framework.id}
                  className="project-framework"
                >
                  {framework.name}
                </p>
              ))}
            </div>

            {/* Mobile Preview */}
            <div className="project-mobile-preview">
              <img
                src={project.bgImage}
                alt={`${project.name} background`}
                className="project-mobile-background"
              />

              <img
                src={project.image}
                alt={`${project.name} preview`}
                className="project-mobile-image"
              />
            </div>
          </div>
        ))}

        {/* Desktop Floating Preview */}
        <div
          ref={previewRef}
          className="project-floating-preview"
        >
          {currentIndex !== null && (
            <img
              src={projects[currentIndex].image}
              alt={`${projects[currentIndex].name} preview`}
              className="project-floating-image"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Works;